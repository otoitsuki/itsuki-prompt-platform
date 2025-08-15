"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface CategoryFilterProps {
  categories: string[]
  selectedCategories?: string[]
  onCategoryChange?: (categories: string[]) => void
}

export function CategoryFilter({ categories, selectedCategories = [], onCategoryChange }: CategoryFilterProps) {
  const [selected, setSelected] = useState<string[]>(selectedCategories)

  const toggleCategory = (category: string) => {
    const newSelected = selected.includes(category) ? selected.filter((c) => c !== category) : [...selected, category]

    setSelected(newSelected)
    onCategoryChange?.(newSelected)
  }

  const clearAll = () => {
    setSelected([])
    onCategoryChange?.([])
  }

  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">分類篩選</h3>
        {selected.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearAll} className="text-gray-400 hover:text-white">
            <X className="h-4 w-4 mr-1" />
            清除全部
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isSelected = selected.includes(category)
          return (
            <Badge
              key={category}
              variant={isSelected ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 ${
                isSelected
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-lg"
                  : "bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              }`}
              onClick={() => toggleCategory(category)}
            >
              {category}
            </Badge>
          )
        })}
      </div>

      {selected.length > 0 && <div className="text-sm text-gray-400">已選擇 {selected.length} 個分類</div>}
    </div>
  )
}
