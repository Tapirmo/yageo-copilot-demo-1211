# Copilot 專案指示（Repository custom instructions）

這份檔案會自動附加到 Copilot Chat、Agent mode、Coding agent 與 Code review 的上下文中。

## 專案背景
- 本專案模擬 SAP SD 銷售訂單的計價邏輯，使用 Node.js 20 + Jest。
- 金額單位為新台幣（TWD），四捨五入到整數；營業稅率 5%。
- 客戶編號（SAP KUNNR）格式為 10 位數字，例如 `0000100234`。

## 撰寫規範
- 使用 CommonJS（`require` / `module.exports`），不要用 ESM。
- 每個公開函式都要有 JSDoc，說明參數與回傳值。
- 輸入不合法時 `throw new Error(...)`，訊息使用英文。
- 程式碼註解與 PR 說明請使用**繁體中文**。

## 測試規範
- 測試檔放在 `tests/`，檔名為 `<模組名>.test.js`。
- 每個函式至少涵蓋：正常值、邊界值、錯誤輸入。
- 修改程式後必須執行 `npm test` 確認全部通過。

## CI/CD
- GitHub Actions workflow 放在 `.github/workflows/`。
- Actions 一律使用固定的主版本（例如 `actions/checkout@v4`）。
