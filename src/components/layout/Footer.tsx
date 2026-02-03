import Link from "next/link"
import { Instagram, Twitter, Linkedin, Github } from "lucide-react"

const footerLinks = {
    product: [
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
        { name: "Examples", href: "#" },
    ],
    resources: [
        { name: "Blog", href: "#" },
        { name: "Help Center", href: "#" },
        { name: "API Docs", href: "#" },
    ],
    company: [
        { name: "About", href: "#" },
        { name: "Contact", href: "#" },
        { name: "Privacy", href: "#" },
    ],
}

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <div className="bg-white/10 p-1.5 rounded-lg group-hover:bg-white/20 transition-colors">
                                <Instagram size={24} className="text-white" />
                            </div>
                            <span className="text-xl font-bold">CaptionAI</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Generate perfect Instagram captions in seconds with AI. Boost your
                            engagement and save time.
                        </p>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="font-bold mb-4">Product</h4>
                        <ul className="space-y-2">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Resources</h4>
                        <ul className="space-y-2">
                            {footerLinks.resources.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Company</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} CaptionAI. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link
                            href="#"
                            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Instagram size={20} />
                        </Link>
                        <Link
                            href="#"
                            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Twitter size={20} />
                        </Link>
                        <Link
                            href="#"
                            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Linkedin size={20} />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
