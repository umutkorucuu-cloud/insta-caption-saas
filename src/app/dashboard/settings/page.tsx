"use client"

import * as React from "react"
import { User, Mail, CreditCard, Bell, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/context/AuthContext"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
    const { user } = useAuth()

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-right-5 fade-in duration-500">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
                <p className="text-slate-500">
                    Manage your account preferences and subscription.
                </p>
            </div>

            <div className="grid gap-6">
                {/* Profile Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User size={20} className="text-instagram-purple" />
                            Profile Information
                        </CardTitle>
                        <CardDescription>
                            Update your account's profile details.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>First Name</Label>
                                <Input defaultValue="John" />
                            </div>
                            <div className="space-y-2">
                                <Label>Last Name</Label>
                                <Input defaultValue="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                <Input className="pl-9" defaultValue="john@example.com" />
                            </div>
                        </div>
                        <Button variant="outline" className="mt-2">Update Profile</Button>
                    </CardContent>
                </Card>

                {/* Subscription Section */}
                <Card className="border-instagram-purple/20 overflow-hidden">
                    <div className="absolute top-0 right-0 p-4">
                        <span className="bg-instagram-gradient text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                            {(user?.plan || "FREE").toUpperCase()} PLAN
                        </span>
                    </div>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CreditCard size={20} className="text-instagram-orange" />
                            Subscription
                        </CardTitle>
                        <CardDescription>
                            You are currently on the {user?.plan || "Free"} plan.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 mb-4">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-600">Credits Remaining</span>
                                <span className="font-semibold text-slate-900">
                                    {user?.plan === "BUSINESS" ? "Unlimited" : `${user?.credits || 0} left`}
                                </span>
                            </div>
                            {user?.plan !== "BUSINESS" && (
                                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-instagram-gradient"
                                        style={{ width: `${Math.min(100, ((user?.credits || 0) / (user?.plan === "PRO" ? 50 : 5)) * 100)}%` }}
                                    />
                                </div>
                            )}
                            <p className="text-xs text-slate-500 mt-2">
                                {user?.plan === "BUSINESS" ? "Enjoy unlimited AI generations." : "Credits reset periodically based on your billing cycle."}
                            </p>
                        </div>
                        <Button variant="gradient" className="w-full sm:w-auto">
                            Upgrade to Pro (Unlimited)
                        </Button>
                    </CardContent>
                </Card>

                {/* Security Section (Password Change) */}
                <PasswordChangeCard />
            </div>
        </div>
    )
}

function PasswordChangeCard() {
    const [currentPassword, setCurrentPassword] = React.useState("")
    const [newPassword, setNewPassword] = React.useState("")
    const [confirmPassword, setConfirmPassword] = React.useState("")
    const [isSubmitting, setIsSubmitting] = React.useState(false)
    const { updatePassword } = useAuth()

    const handleUpdate = async () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            alert("Please fill in all fields")
            return
        }

        if (newPassword !== confirmPassword) {
            alert("New passwords do not match")
            return
        }

        // Strong Password Validation
        const hasNumber = /[0-9]/.test(newPassword)
        const hasSpecial = /[^A-Za-z0-9]/.test(newPassword)
        if (newPassword.length < 8 || !hasNumber || !hasSpecial) {
            alert("New password does not meet security requirements")
            return
        }

        setIsSubmitting(true)
        const formData = new FormData()
        formData.append("currentPassword", currentPassword)
        formData.append("newPassword", newPassword)

        const result = await updatePassword(formData)
        if (result.success) {
            alert("Password updated successfully!")
            setCurrentPassword("")
            setNewPassword("")
            setConfirmPassword("")
        } else {
            alert(result.error || "Failed to update password")
        }
        setIsSubmitting(false)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Shield size={20} className="text-emerald-600" />
                    Security
                </CardTitle>
                <CardDescription>
                    Change your password to keep your account secure.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input
                        id="current-password"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input
                            id="new-password"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input
                            id="confirm-password"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                </div>

                <div className="space-y-1.5 p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">New Password Requirements:</p>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                        <li className={cn("text-xs flex items-center gap-1.5 transition-colors", newPassword.length >= 8 ? "text-green-600" : "text-slate-400")}>
                            <div className={cn("w-1 h-1 rounded-full", newPassword.length >= 8 ? "bg-green-600" : "bg-slate-300")} />
                            Min. 8 characters
                        </li>
                        <li className={cn("text-xs flex items-center gap-1.5 transition-colors", /[0-9]/.test(newPassword) ? "text-green-600" : "text-slate-400")}>
                            <div className={cn("w-1 h-1 rounded-full", /[0-9]/.test(newPassword) ? "bg-green-600" : "bg-slate-300")} />
                            At least 1 number
                        </li>
                        <li className={cn("text-xs flex items-center gap-1.5 transition-colors", /[^A-Za-z0-9]/.test(newPassword) ? "text-green-600" : "text-slate-400")}>
                            <div className={cn("w-1 h-1 rounded-full", /[^A-Za-z0-9]/.test(newPassword) ? "bg-green-600" : "bg-slate-300")} />
                            1 Special character
                        </li>
                    </ul>
                </div>

                <Button
                    onClick={handleUpdate}
                    disabled={isSubmitting}
                    className="mt-2"
                >
                    {isSubmitting ? "Updating..." : "Update Password"}
                </Button>
            </CardContent>
        </Card>
    )
}
