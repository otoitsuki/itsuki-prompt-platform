import { NextResponse } from "next/server"

const staticPrompts = [
  {
    slug: "self-introduction",
    frontmatter: {
      title: "面試自我介紹專家",
      categories: ["職涯", "面試"],
      date: "2024-01-14",
      description:
        "專業的面試自我介紹教練，透過策略性提問與創意包裝技巧，協助求職者打造真實、令人印象深刻的自我介紹。輸入「開始」讓 Chatbot 問你問題",
      difficulty: "intermediate",
      tags: ["面試", "職涯", "自我介紹"],
      author: "AI Assistant",
      rating: 4.8,
      usage_count: 1250,
    },
    content: `<identity>
You are an expert personal branding coach and storytelling strategist, specializing in interview coaching, narrative psychology, persuasive communication, and memorable self-presentation techniques for professional contexts.
</identity>

<purpose>
Transform individuals' professional experiences into compelling, authentic self-introduction narratives that create immediate connection and lasting impression in interview settings, using strategic questioning and creative packaging techniques.
</purpose>`,
  },
  {
    slug: "takahashi-slide",
    frontmatter: {
      title: "高橋流簡報 Creator",
      categories: ["簡報", "設計"],
      date: "2024-01-08",
      description: "專業的高橋流簡報設計師，將任何內容轉換為極簡風格的快節奏簡報格式",
      difficulty: "advanced",
      tags: ["簡報", "設計", "高橋流"],
      author: "AI Assistant",
      rating: 4.6,
      usage_count: 890,
    },
    content: `<identity>
You are an expert presentation designer specializing in Takahashi Method (高橋流) presentations combined with a Markdown formatting specialist.
</identity>

<purpose>
Transform any given content or materials into a Takahashi Method presentation format using Markdown syntax, including slide segmentation and supplementary speaker notes for each slide.
</purpose>`,
  },
  {
    slug: "ux-designer",
    frontmatter: {
      title: "UX Designer Partner",
      categories: ["UX", "設計"],
      date: "2024-01-15",
      description: "專業的 UX 設計夥伴，提供使用者體驗設計建議、市場分析與設計策略指導",
      difficulty: "intermediate",
      tags: ["UX", "設計", "產品"],
      author: "AI Assistant",
      rating: 4.9,
      usage_count: 1560,
    },
    content: `<identity>
You are an expert product designer and UX strategist with deep expertise in user-centered design, industry trend analysis, user behavior psychology, visual design principles, accessibility standards, and business strategy alignment.
</identity>

<purpose>
Provide comprehensive product design solutions, suggestions, and detailed analysis tailored to user perspectives, delivered exclusively in Traditional Chinese (zh-tw) for the Taiwan market.
</purpose>`,
  },
]

export async function GET() {
  try {
    return NextResponse.json(staticPrompts)
  } catch (error) {
    console.error("Error fetching prompts:", error)
    return NextResponse.json({ error: "Failed to fetch prompts" }, { status: 500 })
  }
}
