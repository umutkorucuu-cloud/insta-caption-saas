"use server"

import { prisma } from "@/lib/prisma"
import { hashPassword, verifyPassword } from "@/lib/hash"
import { cookies } from "next/headers"
import { sendSMS } from "@/lib/sms"

// 1. REGISTER
export async function registerUser(formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const name = formData.get("name") as string
    const phone = formData.get("phone") as string

    if (!email || !password || !phone) {
        return { success: false, error: "Missing fields" }
    }

    // Password validation (Server-side)
    const hasNumber = /[0-9]/.test(password)
    const hasSpecial = /[^A-Za-z0-9]/.test(password)
    const isLongEnough = password.length >= 8

    if (!isLongEnough || !hasNumber || !hasSpecial) {
        return { success: false, error: "Password must be at least 8 characters and contain a number and special character." }
    }

    try {
        // Check if user exists (Email OR Phone)
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { email },
                    { phone }
                ]
            }
        })

        if (existingUser) {
            if (existingUser.email === email) return { success: false, error: "Email already exists" }
            if (existingUser.phone === phone) return { success: false, error: "Phone number already used. Multi-account abuse is not allowed." }
        }

        const hashedPassword = await hashPassword(password)

        // Create User
        const user = await prisma.user.create({
            data: {
                email,
                phone,
                name,
                password: hashedPassword,
                credits: 5, // Default 5 credits
                isVerified: false
            }
        })

        // Create Verification Token (Real SMS)
        const code = Math.floor(100000 + Math.random() * 900000).toString()

        try {
            // Clean up any old tokens for this email
            await prisma.verificationToken.deleteMany({
                where: { identifier: email }
            })

            await prisma.verificationToken.create({
                data: {
                    identifier: email,
                    code,
                    expires: new Date(Date.now() + 15 * 60 * 1000) // 15 min
                }
            })

            // SEND SMS
            const smsResult = await sendSMS(phone, code)

            // DEVELOPMENT MODE: Log code to console for testing
            if (process.env.NODE_ENV === 'development') {
                console.log("\n🔐 ========== VERIFICATION CODE ==========")
                console.log(`   Email: ${email}`)
                console.log(`   Phone: ${phone}`)
                console.log(`   CODE:  ${code}`)
                console.log("=========================================\n")
            }

            if (!smsResult.success) {
                console.error("SMS Failed:", smsResult.error)

                // In development, still allow registration even if SMS fails (for testing)
                if (process.env.NODE_ENV === 'development') {
                    console.warn("⚠️  SMS failed but allowing registration in DEV mode. CHECK CONSOLE ABOVE FOR VERIFICATION CODE.")
                    return { success: true, message: "Verification code logged to server console (DEV mode)" }
                }

                // ROLLBACK: Delete user if SMS fails (ONLY in PRODUCTION)
                await prisma.user.delete({ where: { id: user.id } })
                await prisma.verificationToken.deleteMany({ where: { identifier: email } })

                return { success: false, error: `SMS delivery failed: ${smsResult.error || 'Unknown error'}. Please check your phone number.` }
            }

            // Return success
            return { success: true, message: "Verification code sent via SMS" }
        } catch (smsError: any) {
            // ROLLBACK: Delete user if anything fails
            await prisma.user.delete({ where: { id: user.id } }).catch(() => { })
            await prisma.verificationToken.deleteMany({ where: { identifier: email } }).catch(() => { })

            return { success: false, error: "Failed to send verification. Please try again." }
        }

    } catch (error: any) {
        console.error("Register Error:", error)
        const errorMessage = process.env.NODE_ENV === 'development'
            ? `Registration failed: ${error.message || error}`
            : "Registration failed"
        return { success: false, error: errorMessage }
    }
}

// 2. VERIFY
export async function verifyUser(email: string, code: string) {
    try {
        const token = await prisma.verificationToken.findFirst({
            where: {
                identifier: email,
                code
            }
        })

        if (!token) return { success: false, error: "Invalid code" }
        if (token.expires < new Date()) return { success: false, error: "Code expired" }

        // Update User
        await prisma.user.update({
            where: { email },
            data: { isVerified: true }
        })

        // Clean up token
        await prisma.verificationToken.delete({ where: { id: token.id } })

        return { success: true }
    } catch (error) {
        return { success: false, error: "Verification failed" }
    }
}

// 3. LOGIN
export async function loginUser(formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
        const user = await prisma.user.findUnique({ where: { email } })

        if (!user) return { success: false, error: "User not found" }

        const isValid = await verifyPassword(password, user.password)
        if (!isValid) return { success: false, error: "Invalid password" }

        if (!user.isVerified) return { success: false, error: "Please verify your email/phone first" }

        // Set simple session cookie
        const cookieStore = await cookies()
        cookieStore.set("user_session", user.id, { httpOnly: true, path: "/" })

        return {
            success: true,
            user: {
                name: user.name,
                email: user.email,
                credits: user.credits,
                plan: (user as any).plan
            }
        }
    } catch (error) {
        return { success: false, error: "Login failed" }
    }
}

// 4. GET SESSION (For Context)
export async function getSession() {
    const cookieStore = await cookies()
    const userId = cookieStore.get("user_session")?.value

    if (!userId) return null

    try {
        const user = await prisma.user.findUnique({
            where: { id: userId }
        }) as any
        return user
    } catch (error) {
        console.error("Session Error:", error)
        return null
    }
}

// 5. LOGOUT
export async function logoutUser() {
    const cookieStore = await cookies()
    cookieStore.delete("user_session")
    return { success: true }
}
// 6. UPDATE PASSWORD
export async function updatePassword(formData: FormData) {
    const currentPassword = formData.get("currentPassword") as string
    const newPassword = formData.get("newPassword") as string

    const session = await getSession()
    if (!session) return { success: false, error: "Not authenticated" }

    // Validation
    const hasNumber = /[0-9]/.test(newPassword)
    const hasSpecial = /[^A-Za-z0-9]/.test(newPassword)
    const isLongEnough = newPassword.length >= 8

    if (!isLongEnough || !hasNumber || !hasSpecial) {
        return { success: false, error: "New password must be at least 8 characters and contain a number and special character." }
    }

    try {
        const user = await prisma.user.findUnique({ where: { id: session.id } })
        if (!user) return { success: false, error: "User not found" }

        const isValid = await verifyPassword(currentPassword, user.password)
        if (!isValid) return { success: false, error: "Current password is incorrect" }

        const hashedNewPassword = await hashPassword(newPassword)

        await prisma.user.update({
            where: { id: session.id },
            data: { password: hashedNewPassword }
        })

        return { success: true, message: "Password updated successfully" }
    } catch (error) {
        return { success: false, error: "Failed to update password" }
    }
}
