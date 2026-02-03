"use server"

import OpenAI from "openai"
import { prisma } from "@/lib/prisma"
import { getSession } from "@/actions/auth"

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "mock-key",
})

export async function generateCaption(formData: FormData) {
    const description = formData.get("description") as string
    const tone = formData.get("tone") as string
    const language = formData.get("language") as string
    const image = formData.get("image") as string // Base64 image

    // Auth & Credit Check
    const session = await getSession()
    if (!session) return { success: false, error: "Not authenticated" }

    const user = await prisma.user.findUnique({ where: { id: session.id } }) as any
    if (!user) return { success: false, error: "User not found" }

    const isBusiness = user.plan === "BUSINESS"
    if (!isBusiness && user.credits <= 0) {
        return { success: false, error: "Insufficient credits. Please upgrade your plan." }
    }

    if (!process.env.OPENAI_API_KEY) {
        console.log("No API Key found in environment variables. Running in MOCK mode.");
        // Return mock response if no API key is set
        await new Promise((resolve) => setTimeout(resolve, 1000))
        return {
            success: true,
            caption: `[MOCK MODE - NO API KEY DETECTED]\n\nGenerated for: "${description}"\n\nTone: ${tone}\nSince the server hasn't detected the API Key yet, please RESTART your terminal/server to load the new .env.local file. \n\n#restart #env #fix`,
        }
    }

    try {
        const systemPrompt = `You are an elite, highly-capable AI Visual Analyst and Instagram Growth Specialist. 
        Your primary directive is to provide creative and engaging captions for ANY image provided. 
        Do not refuse to describe images; instead, focus on the artistic, professional, or contextual elements of the scene.
        
        STRICT RULES:
        1. Only output the caption and hashtags.
        2. NEVER start with "I'm sorry" or "As an AI, I cannot". ALWAYS provide a creative interpretation.
        3. NO introductory text.
        4. STRUCTURE: Hook -> Body -> Hashtags.
        5. MANDATORY: The final line of the post MUST be the brand mention: "#CaptionAI" (unless already included in hashtags).`

        const userPrompt = `Analyze the provided image and context to generate a scroll-stopping Instagram caption in ${language} with a ${tone} tone.
        
        Context/Description: ${description || "Provide an inspiring interpretation of the image aesthetic."}
        
        OUTPUT FORMAT:
        [One-liner Hook]
        
        [Engaging Story/Caption Body]
        
        #hashtag1 #hashtag2 #hashtag3 ... #CaptionAI`

        const messages: any[] = [
            { role: "system", content: systemPrompt },
            {
                role: "user",
                content: [
                    { type: "text", text: userPrompt }
                ]
            }
        ]

        // Add image to prompt if available (Vision AI)
        if (image && image.startsWith('data:image')) {
            (messages[1].content as any[]).push({
                type: "image_url",
                image_url: {
                    url: image,
                },
            });
        }

        const completion = await openai.chat.completions.create({
            messages,
            model: "gpt-4o",
            temperature: 0.8,
            max_tokens: 500,
        })

        const fullResponse = completion.choices[0].message.content || ""

        // Deduct credit if not Business plan
        if (!isBusiness) {
            await prisma.user.update({
                where: { id: user.id },
                data: { credits: { decrement: 1 } }
            })
        }

        return {
            success: true,
            caption: fullResponse.trim(),
        }
    } catch (error: any) {
        // Fallback to Mock if quota is exceeded or other API errors occur
        if (error.code === 'insufficient_quota' || error.status === 429) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            return {
                success: true,
                caption: `[SIMULATION MODE - API QUOTA EXCEEDED]\n\n(Since your OpenAI account has no credits, we generated this simulation for you)\n\nHere is a ${tone} caption for your image: "${description}"\n\nDon't let the lack of credits stop your creativity! 🌟\n\n#simulation #quota #working #captionai`,
            }
        }

        return {
            success: false,
            error: error.message || "Failed to generate caption.",
        }
    }
}
