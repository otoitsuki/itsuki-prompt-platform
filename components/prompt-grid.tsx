"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Prompt } from "@/lib/prompts"
import { PromptModal } from "./prompt-modal"
import { currentTheme } from "@/lib/design-system"

interface PromptGridProps {
  prompts: Prompt[]
}

export function PromptGrid({ prompts }: PromptGridProps) {
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null)

  if (!prompts || prompts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={`${currentTheme.colors.text.secondary} text-lg`}>目前沒有符合條件的 Prompt</p>
        <p className={`${currentTheme.colors.text.muted} text-sm mt-2`}>請嘗試選擇其他分類或清除篩選條件</p>
      </div>
    )
  }

  return (
    <>
      <div className="mb-6">
        <p className={`${currentTheme.colors.text.secondary} text-sm`}>
          找到 <span className={`${currentTheme.colors.text.primary} font-semibold`}>{prompts.length}</span> 個 Prompt
        </p>
      </div>

      <div className="space-y-3">
        {prompts.map((prompt) => (
          <Card
            key={prompt.slug}
            className={`${currentTheme.colors.background.card} ${currentTheme.glass.default} ${currentTheme.colors.border.default} ${currentTheme.colors.border.hover} hover:${currentTheme.colors.background.cardHover} ${currentTheme.animations.transition} hover:${currentTheme.colors.shadow.default} cursor-pointer group`}
            onClick={() => setSelectedPrompt(prompt)}
          >
            <CardContent className={currentTheme.spacing.cardPadding}>
              <div className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3
                      className={`${currentTheme.colors.text.primary} text-base font-semibold group-hover:${currentTheme.colors.text.accent} ${currentTheme.animations.transition} truncate`}
                    >
                      {prompt.frontmatter.title}
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {prompt.frontmatter.categories?.slice(0, 2).map((category) => (
                        <Badge
                          key={category}
                          variant="outline"
                          className={`${currentTheme.colors.badge.primary} text-xs px-2 py-0.5`}
                        >
                          {category}
                        </Badge>
                      ))}
                      {prompt.frontmatter.categories && prompt.frontmatter.categories.length > 2 && (
                        <Badge
                          variant="outline"
                          className={`${currentTheme.colors.badge.secondary} text-xs px-2 py-0.5`}
                        >
                          +{prompt.frontmatter.categories.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className={`${currentTheme.colors.text.secondary} text-sm truncate`}>
                    {prompt.frontmatter.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedPrompt && (
        <PromptModal prompt={selectedPrompt} isOpen={!!selectedPrompt} onClose={() => setSelectedPrompt(null)} />
      )}
    </>
  )
}
