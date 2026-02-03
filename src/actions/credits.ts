"use server"

import { prisma } from "@/lib/prisma"
import { cookies } from "next/headers"
import { generateCaption as gptGenerate } from "@/actions/generate-caption"

// Wrapper around the generation to handle credits
export async function generateWithCredits(formData: FormData) {
    const cookieStore = await cookies()
    const userId = cookieStore.get("user_session")?.value

    if (!userId) {
        return { success: false, error: "Unauthorized" }
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id: userId }
        })

        if (!user) return { success: false, error: "User not found" }

        // CHECK CREDITS
        if (user.credits <= 0) {
            return {
                success: false,
                error: "Insufficient credits. Please upgrade.",
                outOfCredits: true // Flag for UI to redirect
            }
        }

        // CALL AI (using the existing action logic, but we can't directly call Server Action from Server Action easily if it relies on headers sometimes, so better to import logic or just call it if it's pure)
        // Ideally we refactor generate-caption.ts to separate logic. 
        // For now, let's assume we call the GPT function and then deduct.

        // IMPORTANT: We need to pass the API KEY which is in env.
        // The existing action reads env.

        // Manually importing logic from generate-caption might be complex if it's a server action.
        // Let's refector generation logic here for simplicity or call the existing one.
        // Actually best practice: Move GPT logic to a lib function `lib/openai.ts` and call it from here.
        // But for speed, I will Copy-Paste the GPT logic here slightly modified.

        const description = formData.get("description") as string
        const tone = formData.get("tone") as string
        const language = formData.get("language") as string

        // ... (GPT Logic) ... 
        // Since I can't easily reuse the other file without refactoring it to export a non-action function, 
        // I will rely on the fact that I can call it if I change it to `export const ...` but it's restricted.
        // Solution: Create a new helper in this file for now.

        const result = await gptGenerate(formData) // This is actually fine in Next.js Server Actions to call another if defined properly.

        if (result.success) {
            // DEDUCT CREDIT on success
            await prisma.user.update({
                where: { id: userId },
                data: { credits: { decrement: 1 } }
            })

            // SAVE TO DB HISTORY
            await prisma.caption.create({
                data: {
                    userId,
                    text: result.caption as string,
                    tone
                }
            })

            // Return updated credits
            const updatedUser = await prisma.user.findUnique({ where: { id: userId } })
            return { ...result, credits: updatedUser?.credits }
        }

        return result

    } catch (error) {
        return { success: false, error: "Operation failed" }
    }
}
