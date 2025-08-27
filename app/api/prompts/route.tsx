import { NextResponse } from "next/server"
import { getPromptsFromFiles } from "@/lib/prompts-server"

export const runtime = "nodejs"

export async function GET() {
  try {
    // 從檔案系統讀取完整的 markdown 內容
    const prompts = await getPromptsFromFiles()
    return NextResponse.json(prompts)
  } catch (error) {
    console.error("Error fetching prompts:", error)
    return NextResponse.json({ error: "Failed to fetch prompts" }, { status: 500 })
  }
}
