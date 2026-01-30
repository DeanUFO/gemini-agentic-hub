
# 🤖 Gemini Agentic Hub (Gemini 代理樞紐)

這是一個基於 Google Gemini 3 系列模型構建的高級代理人工作流平台。

## ⚠️ 解決部署失敗 (Error 404)
如果你在 GitHub Actions 看到 `Failed to create deployment (status: 404)`，請執行以下操作：
1. 前往 GitHub 專案的 **Settings** > **Pages**。
2. 在 **Build and deployment > Source** 下拉選單中。
3. **必須**將 `Deploy from a branch` 改為 **`GitHub Actions`**。

## 🚀 部署步驟

### 第一步：配置 API Key
1. 進入 **Settings** > **Secrets and variables** > **Actions**。
2. 點擊 **New repository secret**。
3. Name: `API_KEY` / Value: 填入您的 [Gemini API Key](https://aistudio.google.com/)。

### 第二步：推送代碼
在 VS Code 中進行 Commit 並 Sync Changes。

### 第三步：檢查進度
在 GitHub 頂部的 **Actions** 標籤查看部署狀態。

---

## 💻 本地開發
1. `npm install`
2. `npm run dev`

## 📄 授權
MIT License
