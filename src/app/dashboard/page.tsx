"use client"

import * as React from "react"
import { Copy, Sparkles, Upload, RefreshCw, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select-native"
import { Card, CardContent } from "@/components/ui/card"
import { generateWithCredits } from "@/actions/credits"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
    const [isGenerating, setIsGenerating] = React.useState(false)
    const [result, setResult] = React.useState<string | null>(null)
    const [preview, setPreview] = React.useState<string | null>(null)
    const { checkSession } = useAuth() // To refresh credits in UI
    const router = useRouter()

    // Form State
    const [description, setDescription] = React.useState("")
    const [tone, setTone] = React.useState("professional")
    const [language, setLanguage] = React.useState("en")

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setPreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleGenerate = async () => {
        if (!description && !preview) return

        setIsGenerating(true)
        const formData = new FormData()
        formData.append("description", description)
        formData.append("tone", tone)
        formData.append("language", language)
        if (preview) {
            formData.append("image", preview)
        }

        // Call Server Action with Credits
        const response = await generateWithCredits(formData)

        // Use type narrowing or casting
        if (response.success && 'caption' in response && response.caption) {
            setResult(response.caption as string)

            // Refresh global session to update credit count in sidebar
            checkSession()

            // Save to local history as backup/UI convenience, though now we have DB history too
            const newItem = {
                id: Date.now(),
                caption: response.caption as string,
                date: new Date().toLocaleDateString(),
                image: preview,
                tone: tone
            }
            const existingHistory = JSON.parse(localStorage.getItem("caption_history") || "[]")
            localStorage.setItem("caption_history", JSON.stringify([newItem, ...existingHistory]))

        } else if ('outOfCredits' in response && response.outOfCredits) {
            alert("You have 0 credits left! Redirecting to pricing...")
            router.push("/#pricing")
        } else {
            alert(response.error || "Error generating caption")
        }

        setIsGenerating(false)
    }

    // Results Processing
    const hashtags = result ? Array.from(new Set(result.match(/#\w+/g) || [])) : []
    if (result && !hashtags.some(h => h.toLowerCase() === '#captionai')) {
        hashtags.push('#CaptionAI')
    }
    const cleanCaption = result ? result.replace(/#\w+/g, '').trim() : ""

    const copyToClipboard = () => {
        if (result) {
            const fullText = `${cleanCaption}\n\n${hashtags.join(' ')}`
            navigator.clipboard.writeText(fullText)
            alert("Caption & Hashtags copied!")
        }
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-slate-900">Create Caption</h1>
                <p className="text-slate-500">
                    Upload an image or describe it to generate catchy captions.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="space-y-6">
                    <Card>
                        <CardContent className="p-6 space-y-4">
                            <div className="space-y-2">
                                <Label>Upload Image (Optional but Recommended)</Label>
                                <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-8 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer text-center group overflow-hidden">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                        onChange={handleImageUpload}
                                    />

                                    {preview ? (
                                        <div className="relative z-0 h-48 w-full">
                                            <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-md" />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <p className="text-white font-medium">Click to change</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                                <Upload className="w-6 h-6 text-slate-400 group-hover:text-slate-600" />
                                            </div>
                                            <p className="text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
                                            <p className="text-xs text-slate-400 mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Image Context (Optional)</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Tell the AI more about this photo, context, or what you want to highlight..."
                                    className="h-32 resize-none"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Tone</Label>
                                    <Select value={tone} onChange={(e) => setTone(e.target.value)}>
                                        <option value="professional">Professional</option>
                                        <option value="funny">Funny</option>
                                        <option value="relaxed">Relaxed</option>
                                        <option value="excited">Excited</option>
                                        <option value="sarcastic">Sarcastic</option>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Language</Label>
                                    <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
                                        <option value="en">English</option>
                                        <option value="tr">Turkish</option>
                                        <option value="es">Spanish</option>
                                        <option value="fr">French</option>
                                        <option value="de">German</option>
                                    </Select>
                                </div>
                            </div>

                            <Button
                                variant="gradient"
                                className="w-full h-12 gap-2 mt-2"
                                onClick={handleGenerate}
                                disabled={isGenerating || (!description && !preview)}
                            >
                                {isGenerating ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 animate-spin" /> Analyzing & Generating...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-4 h-4" /> Generate AI Caption
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Output Section */}
                <div className="space-y-6">
                    <Card className="h-full border-instagram-purple/10 bg-gradient-to-br from-white to-slate-50 relative overflow-hidden">
                        {result && (
                            <div className="absolute top-0 left-0 w-full h-1 bg-instagram-gradient" />
                        )}

                        <CardContent className="h-full p-6 flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-instagram-orange" />
                                    Result
                                </h3>
                                {result && (
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs" onClick={copyToClipboard}>
                                            <Copy size={12} /> Copy
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {result ? (
                                <div className="flex-1 bg-white border border-slate-100 rounded-lg p-4 shadow-sm animate-in zoom-in-95 duration-300">
                                    <p className="whitespace-pre-wrap text-slate-700 leading-relaxed font-medium">
                                        {cleanCaption}
                                    </p>
                                </div>
                            ) : (
                                <div className="flex-1 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-center p-8 text-slate-400">
                                    <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                                        <Sparkles className="w-8 h-8 opacity-20" />
                                    </div>
                                    <p className="text-sm">Your generated caption will appear here</p>
                                </div>
                            )}

                            <div className="mt-6 pt-6 border-t border-slate-100">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Hashtags</h4>
                                <div className="flex flex-wrap gap-2">
                                    {result ? (
                                        hashtags.map((tag) => (
                                            <span key={tag} className="text-xs font-medium px-2 py-1 bg-instagram-purple/5 text-instagram-purple rounded-full">
                                                {tag}
                                            </span>
                                        ))
                                    ) : (
                                        [1, 2, 3].map((i) => (
                                            <div key={i} className="h-6 w-16 bg-slate-100 rounded-full animate-pulse" />
                                        ))
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
