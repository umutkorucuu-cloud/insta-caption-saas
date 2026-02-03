import { Instagram, Sparkles } from "lucide-react"
import Link from "next/link"

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Content */}
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                <div className="w-full max-w-sm mx-auto space-y-6">
                    <Link href="/" className="flex items-center gap-2 mb-8 group w-fit">
                        <div className="bg-gradient-to-tr from-instagram-purple via-instagram-pink to-instagram-orange text-white p-1.5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                            <Instagram size={24} />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                            CaptionAI
                        </span>
                    </Link>

                    {children}

                </div>
            </div>

            {/* Right: Visual */}
            <div className="hidden lg:flex flex-col justify-center p-12 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-instagram-gradient opacity-5" />

                {/* Decorative Elements */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-instagram-purple/20 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-instagram-orange/20 rounded-full blur-3xl animate-blob animation-delay-2000" />

                <div className="relative z-10 max-w-lg mx-auto text-center space-y-8">
                    <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 rotate-3 transform transition-transform hover:rotate-0 duration-500">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full bg-slate-200" />
                            <div className="text-left">
                                <div className="h-2.5 w-24 bg-slate-200 rounded-full mb-1.5" />
                                <div className="h-2 w-16 bg-slate-100 rounded-full" />
                            </div>
                        </div>
                        <div className="space-y-2 text-left">
                            <div className="h-2 w-full bg-slate-100 rounded-full" />
                            <div className="h-2 w-5/6 bg-slate-100 rounded-full" />
                            <div className="h-2 w-4/6 bg-slate-100 rounded-full" />
                        </div>
                        <div className="mt-4 flex gap-2">
                            <span className="text-xs font-semibold text-instagram-purple bg-instagram-purple/5 px-2 py-1 rounded-full">#aesthetic</span>
                            <span className="text-xs font-semibold text-instagram-pink bg-instagram-pink/5 px-2 py-1 rounded-full">#viral</span>
                        </div>
                    </div>

                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-sm font-medium mb-6">
                            <Sparkles size={14} className="text-instagram-orange" />
                            <span>Join 10,000+ Creators</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">
                            Generate Viral Captions in Seconds
                        </h2>
                        <p className="text-slate-600 text-lg">
                            Stop wasting time writing captions. Let AI handle the creativity while you focus on creating content.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
