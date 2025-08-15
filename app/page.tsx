"use client"

import { useState, useEffect } from "react"
import { HeroSection } from "@/components/hero-section"
import { PromptGrid } from "@/components/prompt-grid"
import { CategoryFilter } from "@/components/category-filter"
import { getPrompts, getAllCategories } from "@/lib/prompts"
import type { Prompt } from "@/lib/prompts"
import { currentTheme } from "@/lib/design-system"

export default function HomePage() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [availableCategories, setAvailableCategories] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [filteredPrompts, setFilteredPrompts] = useState<Prompt[]>([])

  useEffect(() => {
    const loadPrompts = async () => {
      const allPrompts = await getPrompts()
      const categories = getAllCategories(allPrompts)

      setPrompts(allPrompts)
      setAvailableCategories(categories)
      setFilteredPrompts(allPrompts)
    }

    loadPrompts()
  }, [])

  useEffect(() => {
    if (selectedCategories.length === 0) {
      setFilteredPrompts(prompts)
    } else {
      const filtered = prompts.filter((prompt) =>
        prompt.frontmatter.categories?.some((category) => selectedCategories.includes(category)),
      )
      setFilteredPrompts(filtered)
    }
  }, [selectedCategories, prompts])

  const handleCategoryChange = (categories: string[]) => {
    setSelectedCategories(categories)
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
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <CategoryFilter
              categories={availableCategories}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          <PromptGrid prompts={filteredPrompts} />
        </div>
      </div>
    </main>
  )
}
