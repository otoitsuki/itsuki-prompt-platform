"use client"

import { useState, useEffect } from "react"
import { HeroSection } from "@/components/hero-section"
import { PromptGrid } from "@/components/prompt-grid"
import { CategoryFilter } from "@/components/category-filter"
import type { Prompt } from "@/lib/prompts"
import { getAllCategories } from "@/lib/prompts"
import { currentTheme } from "@/lib/design-system"

// Removed props interface since we'll fetch data from API
export function HomePage() {
  const [mounted, setMounted] = useState(false)
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [availableCategories, setAvailableCategories] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [filteredPrompts, setFilteredPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    fetchPrompts()
  }, [])

  // Function to fetch prompts from API
  const fetchPrompts = async () => {
    try {
      const response = await fetch("/api/prompts")
      if (!response.ok) {
        const message = await response.text()
        throw new Error(`Failed to fetch prompts: ${response.status} ${message}`)
      }
      const data = await response.json()
      setPrompts(data)
      setFilteredPrompts(data)
      setAvailableCategories(getAllCategories(data))
    } catch (error) {
      console.error("Error fetching prompts:", error)
    } finally {
      setLoading(false)
    }
  }

  // 監聽分類變化並過濾 prompts
  useEffect(() => {
    if (selectedCategories.length === 0) {
      // 沒有選中分類時，顯示所有 prompts
      setFilteredPrompts(prompts)
    } else {
      // 有選中分類時，過濾出包含任一選中分類的 prompts
      const filtered = prompts.filter((prompt) =>
        selectedCategories.some((category) =>
          prompt.frontmatter.categories?.includes(category)
        )
      )
      setFilteredPrompts(filtered)
    }
  }, [selectedCategories, prompts])

  const handleCategoryChange = (categories: string[]) => {
    setSelectedCategories(categories)
  }

  if (loading) {
    return (
      <main className={`min-h-screen ${currentTheme.colors.background.primary} relative overflow-hidden`}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">載入中...</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className={`min-h-screen ${currentTheme.colors.background.primary} relative overflow-hidden`}>
      {/* Background particles effect */}
      <div className="absolute inset-0 opacity-30">
        <div
          className={`absolute top-20 left-20 w-64 h-64 ${currentTheme.colors.decorative.particles1} rounded-full blur-3xl animate-pulse`}
        ></div>
        <div
          className={`absolute top-40 right-32 w-48 h-48 ${currentTheme.colors.decorative.particles2} rounded-full blur-3xl animate-pulse delay-1000`}
        ></div>
        <div
          className={`absolute bottom-32 left-1/3 w-56 h-56 ${currentTheme.colors.decorative.particles3} rounded-full blur-3xl animate-pulse delay-2000`}
        ></div>
      </div>

      <div className="relative z-10">
        <HeroSection />

        <div className={`container mx-auto ${currentTheme.spacing.containerPadding}`}>
          {mounted && (
            <>
              <div className="flex flex-col lg:flex-row gap-6 mb-8">
                <CategoryFilter
                  categories={availableCategories}
                  selectedCategories={selectedCategories}
                  onCategoryChange={handleCategoryChange}
                />
              </div>

              <PromptGrid prompts={filteredPrompts} />
            </>
          )}
        </div>
      </div>
    </main>
  )
}
