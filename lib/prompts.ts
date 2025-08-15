import fs from "fs"
import path from "path"
import matter from "gray-matter"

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

const promptsDirectory = path.join(process.cwd(), "content/prompts")

export async function getPrompts(): Promise<Prompt[]> {
  try {
    // Create directory if it doesn't exist
    if (!fs.existsSync(promptsDirectory)) {
      fs.mkdirSync(promptsDirectory, { recursive: true })
      return []
    }

    const fileNames = fs.readdirSync(promptsDirectory)
    const prompts = fileNames
      .filter((name) => name.endsWith(".md"))
      .map((name) => {
        const fullPath = path.join(promptsDirectory, name)
        const fileContents = fs.readFileSync(fullPath, "utf8")
        const { data, content } = matter(fileContents)

        return {
          slug: name.replace(/\.md$/, ""),
          frontmatter: data as PromptFrontmatter,
          content,
        }
      })
      .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime())

    return prompts
  } catch (error) {
    console.error("Error loading prompts:", error)
    return []
  }
}

export async function getPromptBySlug(slug: string): Promise<Prompt | null> {
  try {
    const fullPath = path.join(promptsDirectory, `${slug}.md`)

    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, "utf8")
    const { data, content } = matter(fileContents)

    return {
      slug,
      frontmatter: data as PromptFrontmatter,
      content,
    }
  } catch (error) {
    console.error("Error loading prompt:", error)
    return null
  }
}

export function getAllCategories(prompts: Prompt[]): string[] {
  const categories = new Set<string>()
  prompts.forEach((prompt) => {
    prompt.frontmatter.categories?.forEach((category) => categories.add(category))
  })
  return Array.from(categories).sort()
}

export function getPromptsByCategory(prompts: Prompt[], category: string): Prompt[] {
  return prompts.filter((prompt) => prompt.frontmatter.categories?.includes(category))
}
