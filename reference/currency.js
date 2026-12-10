// 參考解答：Demo 1（Inline 程式碼補全）
// 現場只要在新檔案 src/currency.js 輸入下面這行註解，按 Enter，Copilot 就會建議函式內容。

// 將金額格式化為新台幣顯示字串，例如 12345 -> "NT$12,345"，負數顯示為 "-NT$12,345"
function formatTWD(amount) {
  const sign = amount < 0 ? '-' : '';
  return `${sign}NT$${Math.abs(Math.round(amount)).toLocaleString('en-US')}`;
}

// 依匯率將外幣換算為新台幣，四捨五入到整數
function convertToTWD(amount, rate) {
  if (rate <= 0) throw new Error('Invalid exchange rate');
  return Math.round(amount * rate);
}

module.exports = { formatTWD, convertToTWD };
