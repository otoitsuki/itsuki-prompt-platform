import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Prompt, PromptFrontmatter } from './prompts'

// 獲取所有 markdown 檔案
function getAllMarkdownFiles(): string[] {
  const promptsDirectory = path.join(process.cwd(), 'content', 'prompts')
  
  // 確保資料夾存在
  if (!fs.existsSync(promptsDirectory)) {
    return []
  }
  
  const files = fs.readdirSync(promptsDirectory)
  return files.filter(file => file.endsWith('.md'))
}

// 解析單個 markdown 檔案
function parseMarkdownFile(filename: string): Prompt {
  const promptsDirectory = path.join(process.cwd(), 'content', 'prompts')
  const filePath = path.join(promptsDirectory, filename)
  const fileContent = fs.readFileSync(filePath, 'utf-8')
  
  // 使用 gray-matter 解析 frontmatter
  const { data, content } = matter(fileContent)
  
  // 從檔案名稱生成 slug（移除 .md 後綴）
  const slug = filename.replace(/\.md$/, '')
  
  return {
    slug,
    frontmatter: {
      title: data.title || '',
      categories: data.categories || [],
      date: data.date || new Date().toISOString().split('T')[0],
      description: data.description || '',
      difficulty: data.difficulty,
      tags: data.tags,
      author: data.author,
      rating: data.rating,
      usage_count: data.usage_count,
    },
    content: content.trim(),
  }
}

// 獲取所有 prompts（從 markdown 檔案動態讀取）- 僅在服務器端使用
export async function getPromptsFromFiles(): Promise<Prompt[]> {
  const markdownFiles = getAllMarkdownFiles()
  const prompts = markdownFiles.map(file => parseMarkdownFile(file))
  
  // 按日期排序（最新的在前）
  return prompts.sort((a, b) => 
    new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  )
}

// 根據 slug 獲取單個 prompt - 僅在服務器端使用
export async function getPromptBySlugFromFile(slug: string): Promise<Prompt | null> {
  const filename = `${slug}.md`
  const promptsDirectory = path.join(process.cwd(), 'content', 'prompts')
  const filePath = path.join(promptsDirectory, filename)
  
  // 檢查檔案是否存在
  if (!fs.existsSync(filePath)) {
    return null
  }
  
  try {
    return parseMarkdownFile(filename)
  } catch (error) {
    console.error(`Error reading prompt file ${filename}:`, error)
    return null
  }
}
