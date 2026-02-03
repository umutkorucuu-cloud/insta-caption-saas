"use client"

import {
    Sparkles,
    Hash,
    Zap,
    Languages,
    Copy,
    TrendingUp
} from "lucide-react"

const features = [
    {
        icon: Sparkles,
        title: "AI-Powered Captions",
        description: "Generate unique, engaging captions tailored to your content and brand voice in seconds.",
        color: "from-purple-500 to-indigo-500"
    },
    {
        icon: Hash,
        title: "Smart Hashtags",
        description: "Get trending, relevant hashtags automatically to maximize your reach and engagement.",
        color: "from-pink-500 to-rose-500"
    },
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Generate multiple caption variations instantly. No more writer's block.",
        color: "from-amber-400 to-orange-500"
    },
    {
        icon: Languages,
        title: "Multi-Language",
        description: "Create captions in 20+ languages to reach a global audience effortlessly.",
        color: "from-blue-400 to-cyan-500"
    },
    {
        icon: Copy,
        title: "Multiple Variations",
        description: "Get 5+ caption options for each prompt. Choose the perfect one for your post.",
        color: "from-emerald-400 to-teal-500"
    },
    {
        icon: TrendingUp,
        title: "Engagement Boost",
        description: "Our AI learns from top-performing posts to create captions that drive engagement.",
        color: "from-red-500 to-pink-500"
    }
]

export function Features() {
    return (
        <section id="features" className="py-20 bg-slate-50/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Everything You Need to Stand Out
                    </h2>
                    <p className="text-lg text-slate-600">
                        Powerful features designed to save you time and boost your Instagram presence.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                        >
                            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                                <feature.icon className="text-white w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-instagram-purple transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
