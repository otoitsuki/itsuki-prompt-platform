"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"
import { getThemeClass } from "@/lib/design-system"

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
        <h3 className={`text-lg font-semibold ${getThemeClass("colors.text.primary")}`}>分類篩選</h3>
        {selected.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className={`${getThemeClass("colors.button.clear")} transition-all duration-200`}
          >
            <X className="h-4 w-4 mr-1" />
            清除全部
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {categories.map((category) => {
          const isSelected = selected.includes(category)
          return (
            <Badge
              key={category}
              variant={isSelected ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                isSelected
                  ? // 使用設計系統的選中狀態樣式，提升對比度和視覺吸引力
                    `${getThemeClass("colors.badge.filter.selected")} ${getThemeClass("colors.badge.filter.hover")}`
                  : // 使用設計系統的未選中狀態樣式，確保足夠的對比度
                    `${getThemeClass("colors.badge.filter.unselected")} ${getThemeClass("colors.badge.filter.hover")}`
              }`}
              onClick={() => toggleCategory(category)}
            >
              {category}
            </Badge>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div className={`text-sm ${getThemeClass("colors.text.secondary")} font-medium`}>
          已選擇 <span className={`${getThemeClass("colors.text.accent")} font-semibold`}>{selected.length}</span>{" "}
          個分類
        </div>
      )}
    </div>
  )
}
