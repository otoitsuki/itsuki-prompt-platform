## Prompt Sharing With You

一個以 Next.js 建構的 Prompt 平台，透過讀取 `content/prompts` 下的 Markdown 檔案（含 frontmatter）來展示、篩選與檢視提示詞內容

### 功能特色
- **Markdown 驅動內容**：以 `.md` 檔搭配 frontmatter 管理提示詞與中繼資料。
- **分類/搜尋體驗**：提供分類過濾與關鍵字搜尋（見 `components/`）。
- **即時預覽/彈窗**：可於卡片與 Modal 中瀏覽完整內容。
- **API 供應**：`/api/prompts` 由伺服器端從檔案系統讀取並輸出 JSON。

### 技術棧
- **框架**：Next.js
- **樣式**：Tailwind CSS 4
- **UI**：Radix UI、Shadcn （自訂於 `components/ui`）
- **資料處理**：`gray-matter` 解析 Markdown frontmatter
- **套件管理**：pnpm

### 快速開始
- **環境需求**：
  - Node.js 18+（建議 20+）
  - pnpm 10+

- **安裝與啟動（fish）**：
\`\`\`fish
pnpm install
pnpm dev
\`\`\`
啟動後前往 `http://localhost:3000`。

- **建置與啟動（Production）**：
\`\`\`fish
pnpm build
pnpm start
\`\`\`

- **程式碼檢查**：
\`\`\`fish
pnpm lint
\`\`\`

### NPM Scripts
- `dev`：啟動開發伺服器
- `build`：建置專案
- `start`：以生產模式啟動
- `lint`：執行 Next.js Lint

### 內容模型與 Frontmatter
每個提示詞以一個 Markdown 檔表示，檔名將作為 `slug`（去除 `.md`）。frontmatter 支援：
- `title`：標題（string）
- `categories`：分類（string[]）
- `date`：日期（YYYY-MM-DD）
- `description`：簡述（string）
- `difficulty`：可選（beginner | intermediate | advanced）
- `tags`：可選（string[]）
- `author`：可選（string）
- `rating`：可選（number）
- `usage_count`：可選（number）

\`\`\`md
---
title: "示範 Prompt"
categories: ["設計", "UX"]
date: "2024-01-15"
description: "這是一段摘要描述"
difficulty: "intermediate"
tags: ["research", "ux"]
author: "itsuki"
rating: 4.7
usage_count: 123
---

實際的 Prompt 內容從這裡開始，支援一般 Markdown 語法。
\`\`\`
