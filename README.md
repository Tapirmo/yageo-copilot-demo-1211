# GitHub Copilot Business Demo 手冊：國巨 SAP Team

> **情境：** SAP team 第一次接觸 GitHub Copilot，要用 AI 協助「測試開發 + CI/CD（GitHub Actions）」。
> **授權：** GitHub Copilot Business
> **Demo 專案：** 用 Node.js 模擬 SAP SD 銷售訂單計價（數量 × 單價 → 折扣 → 營業稅），SAP 背景的人一看就懂。
> **建議時間：** 60 分鐘（Demo 45 分 + Q&A 15 分）

---

## 一、Demo 技能清單

| # | Demo 項目 | Copilot 功能 | 時間 | 對 SAP team 的價值 |
|---|---|---|---|---|
| 0 | 專案規範 | Custom instructions（`.github/copilot-instructions.md`） | 3 分 | 讓 AI 遵守團隊規範（例如 KUNNR 格式、繁中註解） |
| 1 | 寫程式 | Inline 程式碼補全 | 5 分 | 寫註解就能產生程式 |
| 2 | 寫測試 | Copilot Chat：`/explain`、`/tests` | 8 分 | 快速補齊單元測試 |
| 3 | 建 CI | Agent mode 產生 GitHub Actions workflow | 8 分 | 不熟 YAML 也能建 CI/CD |
| 4 | 修 CI | 讓 Copilot 解釋失敗原因並修正 | 7 分 | CI 紅燈時快速找出問題 |
| 5 | 交辦任務 | Copilot coding agent（新版文件也稱 cloud agent）：Issue 指派給 Copilot → 自動開 PR | 8 分 | 把小任務丟給 AI 在背景完成 |
| 6 | 審 PR | Copilot code review + PR 摘要 | 6 分 | 自動 Code Review，減輕資深人員負擔 |

**故事線：** 寫程式 → 寫測試 → 建 CI → CI 紅燈 → AI 修好 → 交辦新功能給 AI → AI 幫忙 Review。一路串起來，客戶看到的是完整開發流程，而不是零散功能。

---

## 二、事前準備 Checklist

### 帳號與權限（請國巨 GitHub Org 管理員事先設定）
- [ ] Demo 帳號已被指派 Copilot Business 席位
- [ ] Org → Settings → Copilot → **Policies**：
  - [ ] Copilot in the IDE / Chat：Enabled
  - [ ] Copilot coding agent（cloud agent）：Enabled，並允許 Demo repo 使用
  - [ ] Copilot code review：Enabled
- [ ] Demo repo 已開啟 GitHub Actions

> ⚠️ Coding agent 在 Business 方案中**預設可能是關閉的**，需要管理員到 policy 打開。這是最常卡關的地方，務必提前一天測試。

### 開發環境
- [ ] VS Code（最新版）＋ **GitHub Copilot** / **GitHub Copilot Chat** 擴充套件，已登入 Demo 帳號
- [ ] Node.js 20 以上
- [ ] Git、可 push 到 GitHub

### 建立 Demo repo
```bash
# 解壓縮本專案後
cd yageo-copilot-demo
npm install
npm test          # 預期：1 failed, 4 passed（這是故意的，Demo 4 要用）

git init
git add .          # .gitignore 已排除 node_modules/ 與 coverage/
git status         # 確認沒有 node_modules
git commit -m "init: order calculator demo"
git branch -M main
git remote add origin https://github.com/<ORG>/yageo-copilot-demo.git
git push -u origin main
```

> 💡 準備兩份 repo 最保險：一份「乾淨版」用來現場演示，一份「完成版」在網路或 AI 回應出狀況時切換展示。

### 專案結構
```
yageo-copilot-demo/
├── .gitignore                    # 排除 node_modules/、coverage/
├── .gitattributes                # 統一 LF 換行，避免 Windows CRLF 警告
├── .github/
│   └── copilot-instructions.md   # Demo 0：專案層級的 AI 指示
├── src/
│   └── orderCalculator.js        # 訂單計價邏輯（含一個故意埋的 bug）
├── tests/
│   └── orderCalculator.test.js   # 只寫了 5 個測試，Demo 2 再補
├── docs/
│   └── issue-for-coding-agent.md # Demo 5：要指派給 Copilot 的 Issue
└── reference/                    # 參考解答（現場備案用，不要先放進 repo 的正式位置）
    ├── ci.yml
    └── currency.js
```

---

## 三、Demo 步驟

### Demo 0：Custom instructions（3 分鐘）

**目的：** 先說明「Copilot 不是通用聊天機器人，可以教它團隊規範」。

1. 打開 `.github/copilot-instructions.md`，簡單講解內容（CommonJS、KUNNR 10 碼、繁中註解、測試規範）。
2. 說明重點：這份檔案放在 repo 裡，**全團隊共用**，Chat、Agent、Coding agent、Code review 都會讀取。

**講稿：** 「SAP 團隊有自己的命名規則與欄位格式，寫在這裡，Copilot 就會照著做，不用每次在 prompt 重講。」

---

### Demo 1：Inline 程式碼補全（5 分鐘）

1. 新建檔案 `src/currency.js`。
2. 輸入下面這行註解後按 Enter：
   ```js
   // 將金額格式化為新台幣顯示字串，例如 12345 -> "NT$12,345"，負數顯示為 "-NT$12,345"
   ```
3. 出現灰色建議後按 **Tab** 接受。
4. 再輸入第二個註解：
   ```js
   // 依匯率將外幣換算為新台幣，四捨五入到整數
   ```
5. 最後輸入 `module.exports`，Copilot 會自動補上匯出的函式名稱。

**可補充：** `Alt + ]` / `Alt + [`（Mac：`Option + ]`）切換其他建議。

**參考解答：** `reference/currency.js`

---

### Demo 2：Copilot Chat 解釋程式與產生測試（8 分鐘）

1. 打開 `src/orderCalculator.js`，開啟 Copilot Chat（`Ctrl + Alt + I` / Mac `Cmd + Ctrl + I`）。
2. 選取整個檔案，輸入：
   ```
   /explain 用繁體中文說明這個模組的計價流程
   ```
3. 選取 `calcTotal` 函式，輸入：
   ```
   /tests 幫 calcTotal 產生 Jest 單元測試，包含正常、邊界值與錯誤輸入，加到 tests/orderCalculator.test.js
   ```
4. 套用建議後在 Terminal 執行 `npm test`。

**講稿重點：**
- 注意 Copilot 產生的測試會遵守 custom instructions（例如測試檔位置、繁中描述）。
- 也可以點選 `#file` 加入其他檔案作為上下文。

---

### Demo 3：Agent mode 產生 GitHub Actions CI（8 分鐘）

1. Chat 面板上方模式切換到 **Agent**。
2. 輸入：
   ```
   幫我建立 GitHub Actions workflow：
   1. push 到 main 或對 main 開 PR 時觸發，也允許手動觸發
   2. 使用 Node.js 20 和 22 矩陣測試
   3. 執行 npm ci 與 npm test，並產生 coverage
   4. Node 20 那組把 coverage 上傳為 artifact
   檔案放在 .github/workflows/ci.yml
   ```
3. Agent 會自己建立檔案，可能還會詢問是否執行指令，按 **Continue / Allow**。
4. 檢視 diff 後按 **Keep**。
5. Commit & push：
   ```bash
   git add . && git commit -m "ci: add GitHub Actions workflow" && git push
   ```
6. 到 GitHub repo → **Actions** 分頁，可以看到 workflow 執行，**結果是紅燈 ❌**（這是故意的）。

**講稿：** 「Agent mode 跟 Chat 不同，它會自己決定要改哪些檔案、執行哪些指令，比較像一個會動手的同事。」

**備案：** 若 Copilot 產生的版本有問題，直接複製 `reference/ci.yml`。

---

### Demo 4：用 Copilot 找出 CI 失敗原因並修正（7 分鐘）

1. 在 GitHub Actions 失敗的 job 頁面，點選 **Explain error**（或 Copilot 圖示），讓 Copilot 解釋失敗原因。
   - 若畫面上沒有這個按鈕，就複製錯誤 log 貼到 VS Code Chat。
2. Copilot 會指出：`applyDiscount(50000)` 預期 45000，實際回傳 47500。
3. 回到 VS Code，在 Chat（Agent mode）輸入：
   ```
   CI 上 "滿 50,000 打 9 折（邊界值）" 這個測試失敗，請找出原因並修正程式，修完執行 npm test 確認
   ```
4. Copilot 會把 `subtotal > 50000` 改成 `subtotal >= 50000`，並自己執行測試。
5. Push 後回到 Actions，變成**綠燈 ✅**。

> 🐞 **埋的 bug：** `src/orderCalculator.js` 的 `applyDiscount` 中 `subtotal > 50000` 應為 `>=`（註解寫「滿 50,000（含）」）。

**講稿：** 「這種邊界值 bug 很常見，SAP 定價條件也常有『含/不含』的問題。有測試 + CI + Copilot，問題在上線前就被抓到。」

---

### Demo 5：Copilot coding agent，把 Issue 交給 AI（8 分鐘）

> 這個 Demo 需要 5–15 分鐘讓 agent 在背景工作，**建議在 Demo 2 開始前就先指派**，到這段直接展示結果。

1. GitHub repo → **Issues** → **New issue**，內容複製 `docs/issue-for-coding-agent.md`。
2. 右側 **Assignees** 選擇 **Copilot**。
3. Copilot 會在 Issue 上回應 👀，接著建立一個 Draft PR。
4. 點進 PR 可以看到：
   - Copilot 的工作過程（View session / log）
   - 它新增的 `validateOrder` 函式與測試
   - CI 自動執行的結果
5. 在 PR 留言要求修改，例如：
   ```
   @copilot 請在錯誤訊息中加上實際收到的 customerId 方便除錯
   ```
   Copilot 會再推一次 commit。

**講稿：**
- 「Coding agent 在 GitHub Actions 提供的雲端環境工作，不需要開發者的電腦。」
- 「它只能推到自己的 `copilot/` 分支，PR 一定要人審核才能 merge，治理上很安全。」

---

### Demo 6：Copilot code review 與 PR 摘要（6 分鐘）

1. 在 Demo 5 的 PR（或自己開一個新 PR）右側 **Reviewers** 選擇 **Copilot**。
2. 約 1–2 分鐘後，Copilot 會留下 review comments，有些附帶 **Suggested change**，可一鍵套用。
3. 自己開 PR 時，在 description 點 Copilot 圖示 → **Summary**，自動產生 PR 摘要。

**可補充：** 管理員可在 repo/org 的 Rulesets 設定「所有 PR 自動請 Copilot review」。

---

## 四、常見 Q&A（事先準備）

| 問題 | 建議回答方向 |
|---|---|
| 我們的程式碼會被拿去訓練模型嗎？ | Business / Enterprise 方案的程式碼與 prompt 不會用於訓練模型；細節請以 GitHub 官方 Trust Center 與合約條款為準。 |
| 支援 ABAP 嗎？ | Copilot 可處理 ABAP 等多數語言，但品質跟該語言的公開資料量有關。建議先以 SAP CAP（Node.js / Java）、UI5（JavaScript）、Python 整合腳本開始 PoC，ABAP 另外評估。 |
| 可以限制哪些檔案不要被 Copilot 讀取嗎？ | 可以，Business 支援 Content exclusion，由管理員設定排除的路徑。 |
| Coding agent 會用到 Actions 分鐘數嗎？ | 會，它在 GitHub Actions 環境執行，會消耗 Actions 分鐘數與 Copilot 的進階請求（AI credits）額度，具體額度依當期方案為準。 |
| 可以避免產生跟開源程式碼一樣的內容嗎？ | 可以，管理員可開啟「Block suggestions matching public code」。 |
| 管理員可以看到使用狀況嗎？ | 可以，有使用量/採用率報表與 audit log。 |

---

## 五、現場注意事項

1. **AI 每次回答不完全相同**：事前多跑幾次，熟悉各種可能輸出；出狀況就切換到 `reference/` 的參考解答。
2. **Demo 5 一定要提前啟動**，不要讓客戶乾等。
3. 字體放大（VS Code `Ctrl + =`），Chat 面板拉寬。
4. 關閉不相干的 VS Code 擴充套件與通知。
5. 結尾建議提出下一步：**選一個真實的 SAP 相關小專案（例如 CAP 服務或 RFC 整合腳本）做 2 週 PoC**。
