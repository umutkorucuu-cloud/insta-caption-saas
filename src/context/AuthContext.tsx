"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { registerUser, loginUser, verifyUser, logoutUser, getSession, updatePassword } from '@/actions/auth'

interface User {
    email: string
    name: string
    credits: number
    plan: 'FREE' | 'PRO' | 'BUSINESS'
    isVerified: boolean
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (formData: FormData) => Promise<{ success: boolean; error?: string }>
    register: (formData: FormData) => Promise<{ success: boolean; error?: string; code?: string }>
    verify: (email: string, code: string) => Promise<{ success: boolean; error?: string }>
    logout: () => Promise<void>
    checkSession: () => Promise<void>
    updatePassword: (formData: FormData) => Promise<{ success: boolean; error?: string; message?: string }>
    resendCode: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()

    const checkSession = async () => {
        try {
            const sessionUser = await getSession()
            if (sessionUser) {
                setUser(sessionUser as any)
                setIsAuthenticated(true)
            } else {
                setUser(null)
                setIsAuthenticated(false)
            }
        } catch (e) {
            setUser(null)
            setIsAuthenticated(false)
        } finally {
            setIsLoading(false)
        }
    }

    // Load session on mount
    useEffect(() => {
        checkSession()
    }, [])

    const login = async (formData: FormData) => {
        setIsLoading(true)
        const result = await loginUser(formData)

        if (result.success && result.user) {
            setUser(result.user as any)
            setIsAuthenticated(true)
        }

        setIsLoading(false)
        return result
    }

    const register = async (formData: FormData) => {
        setIsLoading(true)
        const result = await registerUser(formData)
        setIsLoading(false)
        return result
    }

    const verify = async (email: string, code: string) => {
        setIsLoading(true)
        const result = await verifyUser(email, code)
        if (result.success) {
            // Refresh session if needed, or just let user login
        }
        setIsLoading(false)
        return result
    }

    const logout = async () => {
        await logoutUser()
        setUser(null)
        setIsAuthenticated(false)
        router.push('/login')
    }

    const resendCode = () => {
        alert("Code resent (check your simulated SMS inbox)")
    }

    const updatePasswordAction = async (formData: FormData) => {
        const result = await updatePassword(formData)
        return result
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, register, verify, logout, checkSession, resendCode, updatePassword: updatePasswordAction }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
