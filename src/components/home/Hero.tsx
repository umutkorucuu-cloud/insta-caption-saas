"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Instagram, Sparkles, Hash } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Decorative Blurs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-instagram-purple/10 rounded-full blur-3xl opacity-50 mix-blend-multiply filter animate-blob" />
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-instagram-orange/10 rounded-full blur-3xl opacity-50 mix-blend-multiply filter animate-blob animation-delay-2000" />
                <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-instagram-pink/10 rounded-full blur-3xl opacity-50 mix-blend-multiply filter animate-blob animation-delay-4000" />
            </div>

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* Left Column: Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col items-start space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-instagram-purple/5 border border-instagram-purple/10 text-instagram-purple text-sm font-medium">
                            <Sparkles size={14} />
                            <span>AI-Powered Caption Generation</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                            Create Perfect <br />
                            <span className="text-gradient">Instagram Captions</span> <br />
                            in Seconds
                        </h1>

                        <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                            Stop staring at a blank screen. Generate engaging captions,
                            trending hashtags, and creative emojis with AI. Boost your
                            Instagram engagement effortlessly.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Button variant="gradient" size="lg" className="gap-2 text-base" asChild>
                                <Link href="/register">
                                    Start Free Trial <ArrowRight size={18} />
                                </Link>
                            </Button>
                            <Button variant="outline" size="lg" className="gap-2 text-base" asChild>
                                <Link href="/dashboard">
                                    <Instagram size={18} /> See Example
                                </Link>
                            </Button>
                        </div>

                        <div className="flex items-center gap-8 pt-4">
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-slate-900">10K+</span>
                                <span className="text-sm text-slate-500">Active Users</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-slate-900">500K+</span>
                                <span className="text-sm text-slate-500">Captions Generated</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-slate-900">4.9/5</span>
                                <span className="text-sm text-slate-500">User Rating</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-4 text-sm text-slate-500">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div
                                        key={i}
                                        className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs overflow-hidden"
                                    >
                                        {/* Placeholder avatars */}
                                        <div className={`w-full h-full bg-gradient-to-br from-gray-200 to-gray-300`} />
                                    </div>
                                ))}
                            </div>
                            <span>Join 10,000+ content creators</span>
                        </div>
                    </motion.div>

                    {/* Right Column: Demo Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative mx-auto lg:ml-auto w-full max-w-md"
                    >
                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 z-10 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 hidden sm:block"
                        >
                            <div className="bg-instagram-gradient p-2 rounded-xl text-white">
                                <Hash size={24} />
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-8 -left-8 z-10 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 hidden sm:block"
                        >
                            <div className="bg-yellow-100 p-2 rounded-xl text-yellow-600">
                                <Sparkles size={24} />
                            </div>
                        </motion.div>

                        {/* Instagram Mockup Card */}
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 border-b border-gray-50">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-instagram-yellow to-instagram-purple p-[2px]">
                                        <div className="w-full h-full rounded-full bg-white border-2 border-transparent" />
                                    </div>
                                    <div>
                                        <div className="h-3 w-24 bg-slate-200 rounded-full mb-1" />
                                        <div className="h-2 w-16 bg-slate-100 rounded-full" />
                                    </div>
                                </div>
                                <div className="h-4 w-4 rounded-full bg-slate-200" />
                            </div>

                            {/* Image Placeholder */}
                            <div className="aspect-square bg-slate-50 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-slate-200 animate-pulse" />
                                <Instagram className="text-slate-300 relative z-10 w-16 h-16 opacity-50" />
                            </div>

                            {/* Actions */}
                            <div className="p-4 space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-4">
                                        <div className="h-6 w-6 rounded-full bg-slate-200" />
                                        <div className="h-6 w-6 rounded-full bg-slate-200" />
                                        <div className="h-6 w-6 rounded-full bg-slate-200" />
                                    </div>
                                    <div className="h-6 w-6 rounded-full bg-slate-200" />
                                </div>

                                {/* Caption Content */}
                                <div className="space-y-2">
                                    <div className="h-4 w-32 bg-slate-200 rounded-full" /> {/* Likes */}
                                    <div className="space-y-1">
                                        <div className="flex gap-2">
                                            <span className="h-4 w-20 bg-slate-200 rounded-full shrink-0" />
                                            <span className="text-sm text-slate-800">
                                                Just captured this amazing sunset! 🌅✨ The colors are absolutely unreal today. Nature works in mysterious ways.
                                            </span>
                                        </div>
                                        <p className="text-sm text-instagram-purple font-medium">
                                            #sunset #nature #vibes #photography #beautiful
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center pt-2">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full">
                                        <Sparkles size={10} /> Generated with CaptionAI
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
