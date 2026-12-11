// 將金額格式化為新台幣顯示字串，例如 12345 -> "NT$12,345"，負數顯示為 "-NT$12,345"
export function formatCurrency(amount) {
  const sign = amount < 0 ? "-" : "";
  const absAmount = Math.abs(amount);
  return `${sign}NT$${absAmount.toLocaleString()}`;
}

// 依匯率將外幣換算為新台幣，四捨五入到整數
export function convertToTWD(amount, rate) {
  return Math.round(amount * rate);
}

module.exports = {
  formatCurrency,
  convertToTWD
};