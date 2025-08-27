## Prompt Sharing With You

分享我自己常用的 Prompt 的 Prompt sharing site。
90% 開發與設計透過 v0 平台（Vide coding + Design）

### 功能
- **Markdown Driven**：以 `.md` 檔搭配 frontmatter 管理 Prompt 。
- **分類/搜尋體驗**：提供分類過濾功能。
- **即時預覽/彈窗**：可於卡片與 Modal 中瀏覽完整 Prompt。

### Tech Stack
- **框架**：Next.js
- **樣式**：Tailwind、Radix UI、Shadcn （自訂於 `components/ui`）
- **資料處理**：`gray-matter` 解析 Markdown frontmatter
- **套件管理**：pnpm

### Install & Dev
- **環境需求**：
  - Node.js 18+（建議 20+）
  - pnpm 10+

- **安裝與啟動（fish）**：
```
pnpm install
pnpm dev
```
啟動後前往 `http://localhost:3000`。

- **建置與啟動 - Production**：
```
pnpm build
pnpm start
```

### NPM Scripts
- `dev`：啟動開發伺服器
- `build`：建置專案
- `start`：以生產模式啟動
- `lint`：執行 Next.js Lint

### Prompt Frontmatter
每個 Prompt 以一個 Markdown 檔表示，檔名將作為 `slug`（去除 `.md`）。frontmatter 支援：
- `title`：標題（string）
- `categories`：分類（string[]）
- `date`：日期（YYYY-MM-DD）
- `description`：簡述（string）
- `difficulty`：可選（beginner | intermediate | advanced）
- `tags`：可選（string[]）
- `author`：可選（string）
- `rating`：可選（number）
- `usage_count`：可選（number）


### Author

Itsuki Lin