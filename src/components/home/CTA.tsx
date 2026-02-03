"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

export function CTA() {
    return (
        <section className="py-24 bg-instagram-gradient text-white relative overflow-hidden">
            {/* Decorative Circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    Ready to Level Up Your Instagram Game?
                </h2>
                <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Join 10,000+ creators generating perfect captions every day.
                    Start your free trial today and feel the difference.
                </p>

                <div className="flex flex-col items-center gap-6">
                    <Button
                        size="lg"
                        className="bg-white text-instagram-pink hover:bg-white/90 text-lg px-8 py-6 h-auto shadow-xl"
                        asChild
                    >
                        <Link href="/register">
                            Start Free Trial - No Credit Card Required
                        </Link>
                    </Button>

                    <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/90">
                        <span className="flex items-center gap-2">
                            <Check size={16} /> Cancel anytime
                        </span>
                        <span className="flex items-center gap-2">
                            <Check size={16} /> No commitment
                        </span>
                        <span className="flex items-center gap-2">
                            <Check size={16} /> 7-day free trial
                        </span>
                    </div>
                </div>
            </div>
        </section>
    )
}
