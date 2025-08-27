export const designSystem = {
  // 主要色彩系統 - 基於參考圖的淺紫色配色方案
  colors: {
    // 背景色系 - 淺紫色漸層背景
    background: {
      primary: "bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50", // 主背景
      card: "bg-white/80", // 卡片背景
      cardHover: "bg-white/90", // 卡片懸停
      modal: "bg-white/85", // Modal 背景
    },

    // 文字色系 - 深色文字確保可讀性
    text: {
      primary: "text-gray-900", // 主要文字
      secondary: "text-gray-600", // 次要文字
      muted: "text-gray-500", // 靜音文字
      accent: "text-purple-600", // 強調文字
      gradient: "bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent", // 漸層文字
    },

    // 邊框色系 - 淺色邊框
    border: {
      default: "border-purple-100", // 預設邊框
      hover: "border-purple-200", // 懸停邊框
      accent: "border-purple-300", // 強調邊框
    },

    // 陰影色系 - 柔和陰影
    shadow: {
      default: "shadow-lg shadow-purple-100/50", // 預設陰影
      glow: "shadow-purple-200/30", // 光暈效果
    },

    // Badge 色系 - 淺紫色調
    badge: {
      primary: "border-purple-200 text-purple-700 bg-purple-50", // 主要 Badge
      secondary: "border-gray-200 text-gray-600 bg-gray-50", // 次要 Badge
      filter: {
        unselected: "bg-white/90 border-purple-200 text-purple-700 hover:bg-purple-50 hover:border-purple-300", // 未選中狀態
        selected:
          "bg-gradient-to-r from-purple-600 to-indigo-600 border-purple-600 text-white shadow-lg shadow-purple-200/50", // 選中狀態
        hover: "hover:scale-105 hover:shadow-lg hover:shadow-purple-200/30", // 懸停效果
      },
    },

    // 按鈕色系
    button: {
      ghost: "text-gray-600 hover:text-gray-900 hover:bg-purple-50", // Ghost 按鈕
      primary: "bg-purple-600 hover:bg-purple-700 text-white", // 主要按鈕
      clear: "text-purple-600 hover:text-purple-800 hover:bg-purple-50/80", // 清除按鈕
    },

    // 裝飾性漸層 - 彩色漸層效果
    decorative: {
      orb1: "bg-gradient-to-r from-purple-400 to-pink-400", // 裝飾球體 1
      orb2: "bg-gradient-to-r from-blue-400 to-purple-400", // 裝飾球體 2
      orb3: "bg-gradient-to-r from-indigo-400 to-blue-400", // 裝飾球體 3
      particles1: "bg-gradient-to-r from-purple-200/30 to-pink-200/30", // 粒子效果 1
      particles2: "bg-gradient-to-r from-blue-200/30 to-purple-200/30", // 粒子效果 2
      particles3: "bg-gradient-to-r from-indigo-200/30 to-blue-200/30", // 粒子效果 3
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
  // 預設淺紫色主題（基於參考圖）
  lavender: designSystem,

  // 藍色主題
  blue: {
    ...designSystem,
    colors: {
      ...designSystem.colors,
      background: {
        primary: "bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50",
        card: "bg-white/80",
        cardHover: "bg-white/90",
        modal: "bg-white/85",
      },
      text: {
        ...designSystem.colors.text,
        accent: "text-blue-600",
        gradient: "bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent",
      },
      border: {
        default: "border-blue-100",
        hover: "border-blue-200",
        accent: "border-blue-300",
      },
      badge: {
        primary: "border-blue-200 text-blue-700 bg-blue-50",
        secondary: "border-gray-200 text-gray-600 bg-gray-50",
        filter: {
          unselected: "bg-white/90 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300", // 未選中狀態
          selected:
            "bg-gradient-to-r from-blue-600 to-cyan-600 border-blue-600 text-white shadow-lg shadow-blue-200/50", // 選中狀態
          hover: "hover:scale-105 hover:shadow-lg hover:shadow-blue-200/30", // 懸停效果
        },
      },
      button: {
        ...designSystem.colors.button,
        clear: "text-blue-600 hover:text-blue-800 hover:bg-blue-50/80", // 清除按鈕
      },
    },
  },

  // 綠色主題
  green: {
    ...designSystem,
    colors: {
      ...designSystem.colors,
      background: {
        primary: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
        card: "bg-white/80",
        cardHover: "bg-white/90",
        modal: "bg-white/85",
      },
      text: {
        ...designSystem.colors.text,
        accent: "text-green-600",
        gradient: "bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent",
      },
      border: {
        default: "border-green-100",
        hover: "border-green-200",
        accent: "border-green-300",
      },
      badge: {
        primary: "border-green-200 text-green-700 bg-green-50",
        secondary: "border-gray-200 text-gray-600 bg-gray-50",
        filter: {
          unselected: "bg-white/90 border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300", // 未選中狀態
          selected:
            "bg-gradient-to-r from-green-600 to-emerald-600 border-green-600 text-white shadow-lg shadow-green-200/50", // 選中狀態
          hover: "hover:scale-105 hover:shadow-lg hover:shadow-green-200/30", // 懸停效果
        },
      },
      button: {
        ...designSystem.colors.button,
        clear: "text-green-600 hover:text-green-800 hover:bg-green-50/80", // 清除按鈕
      },
    },
  },
}

// 當前使用的主題 - 修改這裡可以批次切換整個網站的色彩主題
export const currentTheme = themes.lavender

// 輔助函數：獲取當前主題的樣式
export const getThemeClass = (path: string) => {
  const keys = path.split(".")
  let current: any = currentTheme

  for (const key of keys) {
    current = current?.[key]
  }

  return current || ""
}
