"use client"

import { Edit3, Sparkles, Instagram } from "lucide-react"

const steps = [
    {
        number: "01",
        title: "Describe Your Content",
        description: "Simply type a few words about your photo or video. Tell us what's happening and the vibe you want.",
        icon: Edit3,
        color: "from-purple-500 to-indigo-500",
    },
    {
        number: "02",
        title: "AI Generates Options",
        description: "Our AI instantly creates multiple engaging caption variations with relevant hashtags and emojis.",
        icon: Sparkles,
        color: "from-pink-500 to-rose-500",
    },
    {
        number: "03",
        title: "Copy & Post",
        description: "Choose your favorite caption, copy it with one click, and post directly to Instagram. Done!",
        icon: Instagram,
        color: "from-amber-400 to-orange-500",
    },
]

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Get Started in 3 Simple Steps
                    </h2>
                    <p className="text-lg text-slate-600">
                        Generating perfect captions hasn't been easier.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-instagram-purple/20 via-instagram-pink/20 to-instagram-orange/20 -z-10" />

                    {steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center text-center group">
                            <div
                                className={`w-24 h-24 rounded-full bg-gradient-to-br ${step.color} p-[2px] mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                            >
                                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                                    <step.icon className="w-10 h-10 text-slate-700" />
                                </div>
                            </div>
                            <span className="text-6xl font-bold text-slate-100 absolute -top-4 -z-20 select-none">
                                {step.number}
                            </span>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                {step.title}
                            </h3>
                            <p className="text-slate-600 leading-relaxed max-w-sm">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
