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
      <DialogContent className="bg-white/95 backdrop-blur-xl border-purple-200/50 text-slate-800 max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <DialogHeader className="pb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                {prompt.frontmatter.title}
              </DialogTitle>
              <p className="text-slate-600 text-lg leading-relaxed mb-4">{prompt.frontmatter.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {prompt.frontmatter.categories?.map((category) => (
                  /* Badge 改為淺色背景適配的紫色系 */
                  <Badge
                    key={category}
                    variant="outline"
                    className="border-purple-300 text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors"
                  >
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
              <h3 className="text-lg font-semibold text-slate-700">Prompt 內容</h3>
              <Button
                onClick={() => copyToClipboard(prompt.content)}
                className={`transition-all duration-300 font-medium ${
                  copied
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25"
                    : "bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-lg shadow-purple-600/25"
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

            <div className="bg-slate-50 backdrop-blur-sm rounded-lg p-6 font-mono text-sm leading-relaxed border border-slate-200 shadow-inner">
              <pre className="whitespace-pre-wrap text-slate-800">{prompt.content}</pre>
            </div>
          </div>

          <div className="bg-purple-50/80 backdrop-blur-sm rounded-lg p-6 border border-purple-200/50">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">使用建議</h4>
            <ul className="space-y-2 text-slate-600">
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
