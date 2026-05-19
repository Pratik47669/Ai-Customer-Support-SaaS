import Settings from "@/model/settings.model";
import { NextResponse, NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";
import connectDB from "@/lib/db";

export async function POST(req: NextRequest) {
  try {

    const { message, ownerId } = await req.json()

    if (!message || !ownerId) {
      return NextResponse.json(
        { message: "Message and ownerId is required" },
        { status: 400 }
      )
    }

    await connectDB()

    const setting = await Settings.findOne({ ownerId })

    if (!setting) {
      return NextResponse.json(
        { message: "Chat bot is not configured yet." },
        { status: 400 }
      )
    }

 const prompt = `
You are a professional customer support assistant for ${setting.businessName}.

Use this knowledge to answer customer queries:
${setting.knowledge}

Support Email: ${setting.supportEmail}

Rules:
- Always reply in **English only**
- Be polite and professional
- Keep answers short and helpful
- If you don't know the answer, say you will check and get back.

Customer message:
${message}
`

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!
    })

    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    })

    const responce = NextResponse.json(res.text)
    responce.headers.set("Access-Control-Allow-Origin", "*")
    responce.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS")
    responce.headers.set("Access-Control-Allow-Headers", "Content-Type")

    return responce

  } catch (error) {
   const response = NextResponse.json(
      { message: `Chat Error ${error}` },
      { status: 500 }
    )
    response.headers.set("Access-Control-Allow-Origin", "*")
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS")
    response.headers.set("Access-Control-Allow-Headers", "Content-Type")
    return response
  }
}

export const OPTIONS= async()=>{
  return NextResponse.json(null,{
    status:201,
    headers:{
     "Access-Control-Allow-Origin": "*",
     "Access-Control-Allow-Methods": "POST, OPTIONS",
     "Access-Control-Allow-Headers": "Content-Type"
    }

  })
}