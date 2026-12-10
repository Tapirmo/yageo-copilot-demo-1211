const { calcLineAmount, applyDiscount } = require('../src/orderCalculator');

// 只先寫幾個測試，Demo 2 會請 Copilot 補齊其餘測試案例

describe('calcLineAmount', () => {
  test('數量 x 單價', () => {
    expect(calcLineAmount({ material: 'RC0402', quantity: 100, unitPrice: 2 })).toBe(200);
  });

  test('數量為 0 應拋出錯誤', () => {
    expect(() => calcLineAmount({ material: 'RC0402', quantity: 0, unitPrice: 2 })).toThrow();
  });
});

describe('applyDiscount', () => {
  test('未滿 10,000 不打折', () => {
    expect(applyDiscount(9999)).toBe(9999);
  });

  test('滿 10,000 打 95 折', () => {
    expect(applyDiscount(10000)).toBe(9500);
  });

  test('滿 50,000 打 9 折（邊界值）', () => {
    expect(applyDiscount(50000)).toBe(45000);
  });
});
