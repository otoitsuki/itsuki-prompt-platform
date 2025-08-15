export const designSystem = {
  // 主要色彩系統 - 可以輕鬆替換為任何 Tailwind 顏色
  colors: {
    // 背景色系
    background: {
      primary: "bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900", // 主背景
      card: "bg-white/5", // 卡片背景
      cardHover: "bg-white/10", // 卡片懸停
      modal: "bg-white/5", // Modal 背景
    },

    // 文字色系
    text: {
      primary: "text-white", // 主要文字
      secondary: "text-gray-400", // 次要文字
      muted: "text-gray-500", // 靜音文字
      accent: "text-purple-300", // 強調文字
      gradient: "bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent", // 漸層文字
    },

    // 邊框色系
    border: {
      default: "border-white/10", // 預設邊框
      hover: "border-purple-400/30", // 懸停邊框
      accent: "border-purple-400/20", // 強調邊框
    },

    // 陰影色系
    shadow: {
      default: "shadow-lg shadow-purple-500/10", // 預設陰影
      glow: "shadow-purple-500/20", // 光暈效果
    },

    // Badge 色系
    badge: {
      primary: "border-purple-400/20 text-purple-300 bg-purple-500/5", // 主要 Badge
      secondary: "border-gray-400/20 text-gray-400 bg-gray-500/5", // 次要 Badge
    },

    // 按鈕色系
    button: {
      ghost: "text-gray-400 hover:text-white hover:bg-white/5", // Ghost 按鈕
      primary: "bg-purple-600 hover:bg-purple-700 text-white", // 主要按鈕
    },

    // 裝飾性漸層
    decorative: {
      orb1: "bg-gradient-to-r from-purple-500 to-pink-500", // 裝飾球體 1
      orb2: "bg-gradient-to-r from-orange-500 to-purple-500", // 裝飾球體 2
      orb3: "bg-gradient-to-r from-pink-500 to-orange-500", // 裝飾球體 3
      particles1: "bg-gradient-to-r from-purple-500/20 to-pink-500/20", // 粒子效果 1
      particles2: "bg-gradient-to-r from-orange-500/20 to-purple-500/20", // 粒子效果 2
      particles3: "bg-gradient-to-r from-pink-500/20 to-orange-500/20", // 粒子效果 3
    },
  },

  // 動畫效果
  animations: {
    transition: "transition-all duration-300", // 標準過渡
    hover: "hover:scale-105 transform transition-transform duration-200", // 懸停縮放
    float: "animate-float", // 浮動動畫
    floatDelayed: "animate-float-delayed", // 延遲浮動
    floatSlow: "animate-float-slow", // 慢速浮動
  },

  // 玻璃材質效果
  glass: {
    default: "backdrop-blur-md", // 標準模糊
    strong: "backdrop-blur-lg", // 強模糊
  },

  // 間距系統
  spacing: {
    cardPadding: "p-4", // 卡片內距
    sectionPadding: "px-4 py-16", // 區塊內距
    containerPadding: "px-4 py-12", // 容器內距
  },
}

// 主題變體 - 可以輕鬆切換不同的色彩主題
export const themes = {
  // 預設紫色主題
  purple: designSystem,

  // 藍色主題
  blue: {
    ...designSystem,
    colors: {
      ...designSystem.colors,
      text: {
        ...designSystem.colors.text,
        accent: "text-blue-300",
        gradient: "bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent",
      },
      border: {
        ...designSystem.colors.border,
        hover: "border-blue-400/30",
        accent: "border-blue-400/20",
      },
      badge: {
        primary: "border-blue-400/20 text-blue-300 bg-blue-500/5",
        secondary: "border-gray-400/20 text-gray-400 bg-gray-500/5",
      },
      decorative: {
        orb1: "bg-gradient-to-r from-blue-500 to-cyan-500",
        orb2: "bg-gradient-to-r from-teal-500 to-blue-500",
        orb3: "bg-gradient-to-r from-cyan-500 to-teal-500",
        particles1: "bg-gradient-to-r from-blue-500/20 to-cyan-500/20",
        particles2: "bg-gradient-to-r from-teal-500/20 to-blue-500/20",
        particles3: "bg-gradient-to-r from-cyan-500/20 to-teal-500/20",
      },
    },
  },

  // 綠色主題
  green: {
    ...designSystem,
    colors: {
      ...designSystem.colors,
      text: {
        ...designSystem.colors.text,
        accent: "text-green-300",
        gradient: "bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent",
      },
      border: {
        ...designSystem.colors.border,
        hover: "border-green-400/30",
        accent: "border-green-400/20",
      },
      badge: {
        primary: "border-green-400/20 text-green-300 bg-green-500/5",
        secondary: "border-gray-400/20 text-gray-400 bg-gray-500/5",
      },
      decorative: {
        orb1: "bg-gradient-to-r from-green-500 to-emerald-500",
        orb2: "bg-gradient-to-r from-teal-500 to-green-500",
        orb3: "bg-gradient-to-r from-emerald-500 to-teal-500",
        particles1: "bg-gradient-to-r from-green-500/20 to-emerald-500/20",
        particles2: "bg-gradient-to-r from-teal-500/20 to-green-500/20",
        particles3: "bg-gradient-to-r from-emerald-500/20 to-teal-500/20",
      },
    },
  },
}

// 當前使用的主題 - 修改這裡可以批次切換整個網站的色彩主題
export const currentTheme = themes.purple

// 輔助函數：獲取當前主題的樣式
export const getThemeClass = (path: string) => {
  const keys = path.split(".")
  let current: any = currentTheme

  for (const key of keys) {
    current = current?.[key]
  }

  return current || ""
}
