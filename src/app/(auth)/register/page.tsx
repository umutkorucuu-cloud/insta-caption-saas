"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/AuthContext"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'

export default function RegisterPage() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [password, setPassword] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { register } = useAuth()
    const router = useRouter()

    const handleRegister = async () => {
        if (!name || !email || !password || !phone) {
            alert("Please fill in all fields (including phone for verification)")
            return
        }

        // Strong Password Validation
        const hasNumber = /[0-9]/.test(password)
        const hasSpecial = /[^A-Za-z0-9]/.test(password)
        const isLongEnough = password.length >= 8

        if (!isLongEnough || !hasNumber || !hasSpecial) {
            alert("Password must be at least 8 characters long and contain at least one number and one special character.")
            return
        }
        setIsSubmitting(true)

        const formData = new FormData()
        formData.append("name", name)
        formData.append("email", email)
        formData.append("phone", phone)
        formData.append("password", password)

        const result = await register(formData)
        if (result.success) {
            // Pass email as query param to verify page to auto-fill
            // In Production with Real SMS, we don't show the code in alert.
            // alert(`(SMS Simulation) Verification Code sent to ${phone}: ${result.code}`)
            router.push(`/verify?email=${encodeURIComponent(email)}`)
        } else {
            alert(result.error || "Registration failed")
        }
        setIsSubmitting(false)
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-right-5 fade-in duration-500">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    Create an account
                </h1>
                <p className="text-slate-500">
                    Enter your email and phone to create your account
                </p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" placeholder="name@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <PhoneInput
                        international
                        defaultCountry="TR"
                        value={phone}
                        onChange={(value) => setPhone(value || "")}
                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <div className="space-y-1.5 mt-2">
                        <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Security Requirements:</p>
                        <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                            <li className={cn("text-xs flex items-center gap-1.5 transition-colors", password.length >= 8 ? "text-green-600" : "text-slate-400")}>
                                <div className={cn("w-1 h-1 rounded-full", password.length >= 8 ? "bg-green-600" : "bg-slate-300")} />
                                Min. 8 characters
                            </li>
                            <li className={cn("text-xs flex items-center gap-1.5 transition-colors", /[0-9]/.test(password) ? "text-green-600" : "text-slate-400")}>
                                <div className={cn("w-1 h-1 rounded-full", /[0-9]/.test(password) ? "bg-green-600" : "bg-slate-300")} />
                                At least 1 number
                            </li>
                            <li className={cn("text-xs flex items-center gap-1.5 transition-colors", /[^A-Za-z0-9]/.test(password) ? "text-green-600" : "text-slate-400")}>
                                <div className={cn("w-1 h-1 rounded-full", /[^A-Za-z0-9]/.test(password) ? "bg-green-600" : "bg-slate-300")} />
                                1 Special character
                            </li>
                        </ul>
                    </div>
                </div>
                <Button
                    variant="gradient"
                    className="w-full"
                    onClick={handleRegister}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating Account...</>
                    ) : (
                        "Create Account"
                    )}
                </Button>
            </div>

            <div className="text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="font-medium text-instagram-pink hover:underline"
                >
                    Sign in
                </Link>
            </div>

            <p className="px-8 text-center text-xs text-slate-500">
                By clicking continue, you agree to our{" "}
                <Link
                    href="#"
                    className="underline underline-offset-4 hover:text-slate-900"
                >
                    Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                    href="#"
                    className="underline underline-offset-4 hover:text-slate-900"
                >
                    Privacy Policy
                </Link>
                .
            </p>
        </div>
    )
}
