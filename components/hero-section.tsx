"use client"

import { useState, useEffect } from "react"

export function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const phrases = ["Discover", "Copy", "Create", "Share"]

  useEffect(() => {
    const currentPhrase = phrases[currentIndex]

    if (!isDeleting && typedText.length < currentPhrase.length) {
      // 正在打字
      const timeout = setTimeout(() => {
        setTypedText(currentPhrase.slice(0, typedText.length + 1))
      }, 100)
      return () => clearTimeout(timeout)
    } else if (!isDeleting && typedText.length === currentPhrase.length) {
      // 打字完成，等待後開始刪除
      const timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2000)
      return () => clearTimeout(timeout)
    } else if (isDeleting && typedText.length > 0) {
      // 正在刪除
      const timeout = setTimeout(() => {
        setTypedText(typedText.slice(0, -1))
      }, 50)
      return () => clearTimeout(timeout)
    } else if (isDeleting && typedText.length === 0) {
      // 刪除完成，切換到下一個短語
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % phrases.length)
    }
  }, [typedText, currentIndex, isDeleting, phrases])

  return (
    <section className="relative flex items-center justify-center text-center px-4 py-16">
      {/* Floating gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-20 animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-gradient-to-r from-orange-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-float-delayed"></div>
        <div className="absolute bottom-1/3 left-1/3 w-28 h-28 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full blur-2xl opacity-20 animate-float-slow"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Prompt
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="inline-block min-w-[200px] text-left">
              {typedText}
              <span className="animate-pulse">|</span>
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            探索、複製、創造最佳的 AI Prompt。零後端維護的開源分享平台。
          </p>
        </div>
      </div>
    </section>
  )
}
