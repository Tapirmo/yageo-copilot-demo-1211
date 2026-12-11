/**
 * 訂單金額計算模組
 * 模擬 SAP SD（銷售與配銷）銷售訂單的簡易定價邏輯，作為 GitHub Copilot Demo 用。
 */

const TAX_RATE = 0.05; // 台灣營業稅 5%

/**
 * 驗證訂單客戶與品項
 * @param {{ customerId: string, items: Array<{ material: string }> }} order
 * @returns {boolean}
 */
function validateOrder(order) {
  const customerId = order && order.customerId;
  if (typeof customerId !== 'string' ||
      customerId.length !== 10 || !/^[0-9]{10}$/.test(customerId)) {
    throw new Error(`Invalid customer id: ${String(customerId)}`);
  }
  if (!Array.isArray(order.items) || order.items.length === 0) {
    throw new Error('Order must have at least one item');
  }
  for (const item of order.items) {
    if (!item || typeof item.material !== 'string' || item.material.length === 0) {
      throw new Error('Invalid material');
    }
  }
  return true;
}

/**
 * 計算單一品項金額（數量 x 單價）
 * @param {{ material: string, quantity: number, unitPrice: number }} item
 * @returns {number}
 */
function calcLineAmount(item) {
  if (!item || item.quantity <= 0 || item.unitPrice < 0) {
    throw new Error('Invalid order item');
  }
  return item.quantity * item.unitPrice;
}

/**
 * 計算所有品項小計
 * @param {Array} items
 * @returns {number}
 */
function calcSubtotal(items) {
  return items.reduce((sum, item) => sum + calcLineAmount(item), 0);
}

/**
 * 折扣規則：
 *  - 小計滿 50,000（含）打 9 折
 *  - 小計滿 10,000（含）打 95 折
 *  - 其他不打折
 * @param {number} subtotal
 * @returns {number}
 */
function applyDiscount(subtotal) {
  if (subtotal >= 50000) return subtotal * 0.9;
  if (subtotal >= 10000) return subtotal * 0.95;
  return subtotal;
}

/**
 * 計算訂單總額（含折扣與營業稅）
 * @param {Array} items
 * @returns {{ subtotal: number, discounted: number, tax: number, total: number }}
 */
function calcTotal(items) {
  const subtotal = calcSubtotal(items);
  const discounted = Math.round(applyDiscount(subtotal));
  const tax = Math.round(discounted * TAX_RATE);
  return { subtotal, discounted, tax, total: discounted + tax };
}

module.exports = { TAX_RATE, validateOrder, calcLineAmount, calcSubtotal, applyDiscount, calcTotal };
