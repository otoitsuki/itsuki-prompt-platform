"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy } from "lucide-react"
import type { Prompt } from "@/lib/prompts"
import { PromptModal } from "./prompt-modal"

interface PromptGridProps {
  prompts: Prompt[]
}

export function PromptGrid({ prompts }: PromptGridProps) {
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null)

  const copyToClipboard = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content)
      // TODO: Add toast notification
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  if (!prompts || prompts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">目前沒有符合條件的 Prompt</p>
        <p className="text-gray-500 text-sm mt-2">請嘗試選擇其他分類或清除篩選條件</p>
      </div>
    )
  }

  return (
    <>
      <div className="mb-6">
        <p className="text-gray-400 text-sm">
          找到 <span className="text-white font-semibold">{prompts.length}</span> 個 Prompt
        </p>
      </div>

      <div className="space-y-3">
        {prompts.map((prompt) => (
          <Card
            key={prompt.slug}
            className="glass border-white/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 cursor-pointer group"
            onClick={() => setSelectedPrompt(prompt)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-white text-base font-semibold group-hover:text-purple-300 transition-colors truncate">
                      {prompt.frontmatter.title}
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {prompt.frontmatter.categories?.slice(0, 2).map((category) => (
                        <Badge
                          key={category}
                          variant="outline"
                          className="border-purple-400/30 text-purple-300 bg-purple-500/10 text-xs px-2 py-0.5"
                        >
                          {category}
                        </Badge>
                      ))}
                      {prompt.frontmatter.categories && prompt.frontmatter.categories.length > 2 && (
                        <Badge
                          variant="outline"
                          className="border-gray-400/30 text-gray-400 bg-gray-500/10 text-xs px-2 py-0.5"
                        >
                          +{prompt.frontmatter.categories.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm truncate">{prompt.frontmatter.description}</p>
                </div>

                <div className="flex-shrink-0">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation()
                      copyToClipboard(prompt.content)
                    }}
                    className="text-gray-400 hover:text-white hover:bg-white/10 p-2"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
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
