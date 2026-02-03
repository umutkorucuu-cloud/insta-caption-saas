"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/AuthContext"
import { Loader2, Mail } from "lucide-react"

function VerifyContent() {
    const [code, setCode] = useState("")
    const [isVerifying, setIsVerifying] = useState(false)
    const { verify, resendCode } = useAuth()
    const router = useRouter()
    const searchParams = useSearchParams()
    const email = searchParams.get("email") || ""

    const handleVerify = async () => {
        if (!code || !email) {
            if (!email) alert("Email missing from link. Please register again.")
            return
        }
        setIsVerifying(true)
        const result = await verify(email, code)
        if (result.success) {
            alert("Verified! Please login.")
            router.push("/login")
        } else {
            alert(result.error || "Invalid verification code.")
        }
        setIsVerifying(false)
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-right-5 fade-in duration-500">
            <div className="space-y-2 text-center">
                <div className="w-12 h-12 bg-instagram-purple/10 rounded-full flex items-center justify-center mx-auto mb-4 text-instagram-purple">
                    <Mail size={24} />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    Verify your phone/email
                </h1>
                <p className="text-slate-500">
                    We sent a verification code to <strong>{email}</strong>.
                    Enter the code below to continue.
                </p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="code" className="sr-only">Verification Code</Label>
                    <Input
                        id="code"
                        placeholder="Enter 6-digit code"
                        className="text-center text-lg tracking-widest h-12"
                        maxLength={6}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />
                </div>
                <Button
                    variant="gradient"
                    className="w-full"
                    onClick={handleVerify}
                    disabled={isVerifying}
                >
                    {isVerifying ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verifying...</>
                    ) : (
                        "Verify Account"
                    )}
                </Button>
            </div>

            <div className="text-center text-sm text-slate-500">
                Didn't receive the email?{" "}
                <button
                    onClick={resendCode}
                    className="font-medium text-instagram-pink hover:underline"
                >
                    Click to resend
                </button>
            </div>
        </div>
    )
}

export default function VerifyPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <VerifyContent />
        </Suspense>
    )
}
