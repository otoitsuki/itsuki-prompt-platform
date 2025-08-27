export interface PromptFrontmatter {
  title: string
  categories: string[]
  date: string
  description: string
  difficulty?: "beginner" | "intermediate" | "advanced"
  tags?: string[]
  author?: string
  rating?: number
  usage_count?: number
}

export interface Prompt {
  slug: string
  frontmatter: PromptFrontmatter
  content: string
}

// 從 API 獲取所有 prompts（客戶端使用）
export async function getPrompts(): Promise<Prompt[]> {
  try {
    // 檢查是否在客戶端環境
    if (typeof window === 'undefined') {
      // 在服務器端，直接返回空數組，讓客戶端處理
      return []
    }
    
    const response = await fetch('/api/prompts')
    if (!response.ok) {
      throw new Error('Failed to fetch prompts')
    }
    const prompts: Prompt[] = await response.json()
    return prompts
  } catch (error) {
    console.error('Error fetching prompts:', error)
    return []
  }
}

// 根據 slug 獲取單個 prompt（客戶端使用）
export async function getPromptBySlug(slug: string): Promise<Prompt | null> {
  try {
    const prompts = await getPrompts()
    const prompt = prompts.find((p) => p.slug === slug)
    return prompt || null
  } catch (error) {
    console.error(`Error fetching prompt with slug ${slug}:`, error)
    return null
  }
}

// 獲取所有分類
export function getAllCategories(prompts: Prompt[]): string[] {
  const categories = new Set<string>()
  prompts.forEach((prompt) => {
    prompt.frontmatter.categories?.forEach((category) => categories.add(category))
  })
  return Array.from(categories).sort()
}

// 根據分類篩選 prompts
export function getPromptsByCategory(prompts: Prompt[], category: string): Prompt[] {
  return prompts.filter((prompt) => prompt.frontmatter.categories?.includes(category))
}
