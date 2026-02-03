"use client"

import { Star, Instagram } from "lucide-react"

const testimonials = [
    {
        quote: "CaptionAI saved me hours every week. The captions are so creative and engaging!",
        author: "Sarah M.",
        role: "Influencer",
        stars: 5,
    },
    {
        quote: "Finally, a tool that understands my brand voice. Game changer for my business!",
        author: "Mike T.",
        role: "Small Business Owner",
        stars: 5,
    },
    {
        quote: "The hashtag suggestions increased my reach by 300%. Absolutely worth it!",
        author: "Jessica L.",
        role: "Content Creator",
        stars: 5,
    },
]

export function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-16">
                    Loved by Content Creators Worldwide
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative group hover:shadow-md transition-all duration-300"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(t.stars)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-slate-700 leading-relaxed mb-6 font-medium italic">
                                "{t.quote}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                                    {t.author.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">{t.author}</h4>
                                    <p className="text-sm text-slate-500">{t.role}</p>
                                </div>
                                <Instagram className="ml-auto text-slate-300 w-5 h-5" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
