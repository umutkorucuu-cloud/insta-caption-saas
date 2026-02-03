"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

const plans = [
    {
        name: "Free",
        price: { monthly: 0, annual: 0 },
        originalPrice: { monthly: 0, annual: 0 },
        description: "Perfect for getting started",
        features: [
            "5 Free captions",
            "Basic hashtag suggestions",
            "3 Tone options",
            "Standard support",
        ],
        cta: "Try for Free",
        popular: false,
        link: "/register"
    },
    {
        name: "Pro",
        price: { monthly: 15, annual: 12 },
        originalPrice: { monthly: 29, annual: 24 },
        description: "For professional creators",
        features: [
            "50 captions per month",
            "AI hashtag generator",
            "All tone options",
            "Multi-language support",
            "Caption history",
            "Priority support",
        ],
        cta: "Get Early Bird Pro",
        popular: true,
        link: "/register",
        tag: "Early Bird Deal"
    },
    {
        name: "Business",
        price: { monthly: 29, annual: 24 },
        originalPrice: { monthly: 59, annual: 49 },
        description: "For agencies and brands",
        features: [
            "Unlimited captions",
            "Priority AI processing",
            "AI hashtag generator",
            "All tone options",
            "Multi-language support",
            "Caption history",
            "Priority 24/7 support",
        ],
        cta: "Get Early Bird Business",
        popular: false,
        link: "/register",
        tag: "Best Value"
    },
]

export function Pricing() {
    const [isAnnual, setIsAnnual] = React.useState(true)

    return (
        <section id="pricing" className="py-20 bg-slate-50/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slate-900 text-white text-xs font-bold tracking-widest uppercase animate-pulse">
                        🔥 Launch Special: 50% OFF for first 100 users
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Choose Your Perfect Plan
                    </h2>
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <span
                            className={cn(
                                "text-sm font-medium transition-colors cursor-pointer",
                                !isAnnual ? "text-slate-900" : "text-slate-500"
                            )}
                            onClick={() => setIsAnnual(false)}
                        >
                            Monthly
                        </span>
                        <button
                            className={cn(
                                "w-12 h-6 rounded-full p-1 transition-colors duration-300",
                                isAnnual ? "bg-instagram-gradient" : "bg-slate-300"
                            )}
                            onClick={() => setIsAnnual(!isAnnual)}
                        >
                            <div
                                className={cn(
                                    "w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300",
                                    isAnnual ? "translate-x-6" : "translate-x-0"
                                )}
                            />
                        </button>
                        <span
                            className={cn(
                                "text-sm font-medium transition-colors cursor-pointer flex items-center gap-2",
                                isAnnual ? "text-slate-900" : "text-slate-500"
                            )}
                            onClick={() => setIsAnnual(true)}
                        >
                            Annual
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                                SAVE 25%
                            </span>
                        </span>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={cn(
                                "relative bg-white rounded-2xl p-8 shadow-sm border transition-all duration-300 hover:shadow-xl",
                                plan.popular
                                    ? "border-instagram-pink ring-2 ring-instagram-pink/10 scale-105 z-10"
                                    : "border-slate-100 hover:border-slate-200"
                            )}
                        >
                            {(plan as any).tag && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                                    {(plan as any).tag}
                                </div>
                            )}
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-instagram-gradient text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                    MOST POPULAR
                                </div>
                            )}
                            <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                            <p className="text-slate-500 text-sm mt-2">{plan.description}</p>
                            <div className="my-6">
                                <div className="flex items-baseline gap-1">
                                    {(plan as any).originalPrice?.[isAnnual ? 'annual' : 'monthly'] > 0 && (
                                        <span className="text-sm line-through text-slate-400 mr-1">
                                            ${(plan as any).originalPrice[isAnnual ? 'annual' : 'monthly']}
                                        </span>
                                    )}
                                    <span className="text-4xl font-bold text-slate-900">
                                        ${isAnnual ? plan.price.annual : plan.price.monthly}
                                    </span>
                                    <span className="text-slate-500">/month</span>
                                </div>
                            </div>
                            <Button
                                variant={plan.popular ? "gradient" : "outline"}
                                className="w-full mb-8"
                                asChild
                            >
                                <Link href={plan.link}>
                                    {plan.cta}
                                </Link>
                            </Button>
                            <ul className="space-y-4">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
