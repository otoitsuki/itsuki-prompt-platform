"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, Check } from "lucide-react"
import type { Prompt } from "@/lib/prompts"

interface PromptModalProps {
  prompt: Prompt
  isOpen: boolean
  onClose: () => void
}

export function PromptModal({ prompt, isOpen, onClose }: PromptModalProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white/5 backdrop-blur-xl border-white/10 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {prompt.frontmatter.title}
              </DialogTitle>
              <p className="text-white/90 text-lg leading-relaxed mb-4">{prompt.frontmatter.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {prompt.frontmatter.categories?.map((category) => (
                  <Badge key={category} variant="outline" className="border-blue-400/30 text-white bg-blue-500/10">
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Prompt 內容</h3>
              <Button
                onClick={() => copyToClipboard(prompt.content)}
                className={`transition-all duration-300 ${
                  copied
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    已複製！
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    複製 Prompt
                  </>
                )}
              </Button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 font-mono text-sm leading-relaxed border border-white/10">
              <pre className="whitespace-pre-wrap text-white/95">{prompt.content}</pre>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <h4 className="text-lg font-semibold text-white mb-3">使用建議</h4>
            <ul className="space-y-2 text-white/80">
              <li>• 根據你的具體需求調整 Prompt 中的參數</li>
              <li>• 可以結合多個 Prompt 來達到更好的效果</li>
              <li>• 建議在使用前先測試並調整語言風格</li>
              <li>• 記得根據不同的 AI 模型調整 Prompt 格式</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
