"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
    LayoutDashboard,
    History,
    Settings,
    LogOut,
    Instagram,
    Menu,
    X,
    CreditCard,
    User
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"
import AuthGuard from "@/components/layout/AuthGuard"

const sidebarItems = [
    { name: "Create Caption", href: "/dashboard", icon: LayoutDashboard },
    { name: "History", href: "/dashboard/history", icon: History },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const { user, logout } = useAuth()
    const router = useRouter()

    return (
        <AuthGuard>
            <div className="min-h-screen bg-slate-50 flex">
                {/* Sidebar (Desktop) */}
                <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 fixed inset-y-0 z-50">
                    <div className="p-6">
                        <Link href="/dashboard" className="flex items-center gap-2 group mb-8">
                            <div className="bg-gradient-to-tr from-instagram-purple via-instagram-pink to-instagram-orange text-white p-1.5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                                <Instagram size={24} />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                CaptionAI
                            </span>
                        </Link>

                        <nav className="space-y-1">
                            {sidebarItems.map((item) => {
                                const isActive = pathname === item.href
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                            isActive
                                                ? "bg-instagram-purple/5 text-instagram-purple"
                                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                        )}
                                    >
                                        <item.icon size={20} />
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>

                    <div className="mt-auto p-6 border-t border-slate-100">
                        <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-100">
                            <div className="flex items-center gap-2 mb-2">
                                <div className={cn(
                                    "p-1.5 rounded-md",
                                    user?.plan === "BUSINESS" ? "bg-instagram-purple/10 text-instagram-purple" :
                                        user?.plan === "PRO" ? "bg-instagram-orange/10 text-instagram-orange" : "bg-yellow-100 text-yellow-700"
                                )}>
                                    <CreditCard size={16} />
                                </div>
                                <span className="font-semibold text-sm">{(user?.plan || "Free").charAt(0) + (user?.plan || "Free").slice(1).toLowerCase()} Plan</span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">
                                {user?.plan === "BUSINESS" ? "Unlimited generations active" :
                                    user?.plan === "PRO" ? `${user?.credits || 0}/50 credits remaining` :
                                        `${user?.credits || 0}/5 credits remaining`}
                            </p>
                            {user?.plan !== "BUSINESS" && (
                                <Button variant="gradient" size="sm" className="w-full text-xs h-8" asChild>
                                    <Link href="/#pricing">Upgrade Plan</Link>
                                </Button>
                            )}
                        </div>

                        <div className="flex items-center gap-3 mb-4 p-2 rounded-lg bg-white border border-slate-100 shadow-sm">
                            <div className="w-9 h-9 rounded-full bg-instagram-gradient flex items-center justify-center text-white font-bold overflow-hidden shrink-0">
                                {user?.name ? user.name.charAt(0).toUpperCase() : <User size={18} />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate">{user?.name || "User"}</p>
                                <p className="text-[10px] text-slate-500 truncate flex items-center gap-1">
                                    <span className="bg-slate-900 text-white px-1 rounded-[2px] font-black uppercase tracking-tighter scale-90 origin-left">
                                        {user?.plan || "FREE"}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <Button
                            variant="ghost"
                            className="w-full justify-start text-slate-500 hover:text-red-500 hover:bg-red-50 gap-2 pl-2"
                            onClick={logout}
                        >
                            <LogOut size={18} />
                            Sign Out
                        </Button>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                    {/* Header (Mobile & Desktop) */}
                    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-4 py-3 flex items-center justify-between lg:justify-end">
                        {/* Mobile Menu Trigger */}
                        <div className="lg:hidden flex items-center gap-3">
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className="p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-md"
                            >
                                <Menu size={24} />
                            </button>
                            <span className="font-bold text-slate-900">CaptionAI</span>
                        </div>

                        {/* Desktop Header Actions (Can be expanded) */}
                        <div className="hidden lg:flex items-center gap-4">
                            <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => alert(`You have ${user?.credits || 0} credits remaining.`)}
                            >
                                <CreditCard size={16} /> Check Credits
                            </Button>
                        </div>
                    </header>

                    {/* Mobile Sidebar Overlay */}
                    {isMobileMenuOpen && (
                        <div className="fixed inset-0 z-50 lg:hidden font-sans">
                            <div
                                className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
                                onClick={() => setIsMobileMenuOpen(false)}
                            />
                            <div className="absolute inset-y-0 left-0 w-64 bg-white shadow-xl flex flex-col p-6 animate-in slide-in-from-left duration-200">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                            CaptionAI
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-1 text-slate-500 hover:bg-slate-100 rounded-md"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <nav className="space-y-1">
                                    {sidebarItems.map((item) => {
                                        const isActive = pathname === item.href
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={cn(
                                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                                    isActive
                                                        ? "bg-instagram-purple/5 text-instagram-purple"
                                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                                )}
                                            >
                                                <item.icon size={20} />
                                                {item.name}
                                            </Link>
                                        )
                                    })}
                                </nav>

                                <div className="mt-auto pt-6 border-t border-slate-100">
                                    <Button
                                        variant="ghost"
                                        className="w-full justify-start text-slate-500 gap-2 pl-2"
                                        onClick={logout}
                                    >
                                        <LogOut size={18} />
                                        Sign Out
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                    <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                        {children}
                    </main>
                </div>
            </div>
        </AuthGuard>
    )
}
