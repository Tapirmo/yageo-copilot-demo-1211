# Demo 5 用的 Issue 內容（複製貼到 GitHub 新 Issue，再 Assign 給 Copilot）

**標題：** 新增銷售訂單驗證函式 validateOrder

**內容：**

請在 `src/orderCalculator.js` 新增 `validateOrder(order)` 函式並匯出。

`order` 結構如下：

```js
{
  customerId: '0000100234',   // SAP 客戶編號 KUNNR
  items: [{ material: 'RC0402', quantity: 100, unitPrice: 2 }]
}
```

驗證規則：
1. `customerId` 必須是 10 位數字字串，否則 throw `Invalid customer id`
2. `items` 至少要有 1 筆，否則 throw `Order must have at least one item`
3. 每筆品項的 `material` 不可為空字串，否則 throw `Invalid material`
4. 全部通過時回傳 `true`

驗收條件：
- [ ] 在 `tests/orderCalculator.test.js` 補上對應的單元測試（正常、邊界、錯誤輸入）
- [ ] `npm test` 全部通過
- [ ] GitHub Actions CI 為綠燈
