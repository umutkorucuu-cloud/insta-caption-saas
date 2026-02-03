"use client"

import * as React from "react"
import { Clock, Copy, MoreHorizontal, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HistoryPage() {
    const [history, setHistory] = React.useState<any[]>([])

    React.useEffect(() => {
        const saved = localStorage.getItem("caption_history")
        if (saved) {
            setHistory(JSON.parse(saved))
        }
    }, [])

    const deleteItem = (id: number) => {
        const updated = history.filter(item => item.id !== id)
        setHistory(updated)
        localStorage.setItem("caption_history", JSON.stringify(updated))
    }

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        alert("Copied!")
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-5 fade-in duration-500">
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">History</h1>
                        <p className="text-slate-500">
                            View your previously generated captions.
                        </p>
                    </div>
                    {history.length > 0 && (
                        <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => {
                            if (confirm("Clear all history?")) {
                                setHistory([])
                                localStorage.removeItem("caption_history")
                            }
                        }}>
                            Clear History
                        </Button>
                    )}
                </div>
            </div>

            <div className="grid gap-4">
                {history.length === 0 ? (
                    <div className="text-center py-20 text-slate-400">
                        <p className="text-lg">No history found.</p>
                        <p className="text-sm">Generate some captions to see them here.</p>
                    </div>
                ) : (
                    history.map((item) => (
                        <Card key={item.id} className="p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center hover:shadow-md transition-shadow">
                            <div className="w-full sm:w-16 h-16 bg-slate-100 rounded-lg shrink-0 flex items-center justify-center overflow-hidden">
                                {item.image ? (
                                    <img src={item.image} alt="Thumbnail" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-xs text-slate-400 font-medium">TEXT</span>
                                )}
                            </div>

                            <div className="flex-1 space-y-1">
                                <p className="text-slate-900 font-medium line-clamp-2">
                                    {item.caption}
                                </p>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span className="flex items-center gap-1">
                                        <Clock size={12} /> {item.date}
                                    </span>
                                    <span>•</span>
                                    <span className="bg-slate-100 px-2 py-0.5 rounded-full text-slate-600 capitalize">
                                        {item.tone}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                                <Button variant="outline" size="sm" className="flex-1 sm:flex-none" onClick={() => copyToClipboard(item.caption)}>
                                    <Copy size={14} className="mr-2" /> Copy
                                </Button>
                                <Button variant="ghost" size="icon" className="shrink-0 text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => deleteItem(item.id)}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
