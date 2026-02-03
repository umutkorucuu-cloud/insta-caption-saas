"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Github, Loader2 } from "lucide-react"
import { useAuth } from "@/context/AuthContext"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { login } = useAuth()
    const router = useRouter()

    const handleLogin = async () => {
        if (!email || !password) {
            alert("Please enter email and password")
            return
        }
        setIsSubmitting(true)

        const formData = new FormData()
        formData.append("email", email)
        formData.append("password", password)

        const result = await login(formData)
        if (result.success) {
            router.push("/dashboard")
        } else {
            alert(result.error || "Login failed")
        }
        setIsSubmitting(false)
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-left-5 fade-in duration-500">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    Welcome back
                </h1>
                <p className="text-slate-500">
                    Enter your email to sign in to your account
                </p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" placeholder="name@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <Link
                            href="#"
                            className="text-sm font-medium text-instagram-purple hover:underline"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <Button
                    className="w-full bg-slate-900 hover:bg-slate-800"
                    onClick={handleLogin}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing In...</>
                    ) : (
                        "Sign In"
                    )}
                </Button>
            </div>

            <div className="text-center text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                    href="/register"
                    className="font-medium text-instagram-pink hover:underline"
                >
                    Sign up
                </Link>
            </div>
        </div>
    )
}
