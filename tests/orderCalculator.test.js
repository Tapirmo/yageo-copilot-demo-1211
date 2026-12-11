const { validateOrder, calcLineAmount, applyDiscount, calcTotal } = require('../src/orderCalculator');

// 只先寫幾個測試，Demo 2 會請 Copilot 補齊其餘測試案例

describe('validateOrder', () => {
  const item = { material: 'RC0402', quantity: 100, unitPrice: 2 };

  test('接受有效訂單及單一品項', () => {
    expect(validateOrder({ customerId: '0000100234', items: [item] })).toBe(true);
  });

  test('接受多個品項及十位零客戶編號', () => {
    expect(validateOrder({ customerId: '0000000000', items: [item, { material: 'A' }] })).toBe(true);
  });

  test.each([undefined, null, {}, { customerId: 100234 }, { customerId: '123456789' },
    { customerId: '12345678901' }, { customerId: '123456789a' }, { customerId: '1234567890\n' }])(
    '拒絕無效的訂單或客戶編號：%p', (order) => {
      expect(() => validateOrder(order)).toThrow('Invalid customer id');
    }
  );

  test('錯誤訊息包含收到的客戶編號', () => {
    expect(() => validateOrder({ customerId: '123456789a', items: [item] }))
      .toThrow('Invalid customer id: 123456789a');
  });

  test.each([undefined, null, [], {}, 'item'])('拒絕無效或空的品項清單：%p', (items) => {
    expect(() => validateOrder({ customerId: '0000100234', items }))
      .toThrow('Order must have at least one item');
  });

  test.each([null, {}, { material: '' }, { material: 123 }])('拒絕無效的品項：%p', (invalidItem) => {
    expect(() => validateOrder({ customerId: '0000100234', items: [item, invalidItem] }))
      .toThrow('Invalid material');
  });
});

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

  test('未滿 50,000 打 95 折', () => {
    expect(applyDiscount(49999)).toBeCloseTo(47499.05);
  });

  test('滿 50,000 打 9 折（邊界值）', () => {
    expect(applyDiscount(50000)).toBe(45000);
  });

  test('超過 50,000 打 9 折', () => {
    expect(applyDiscount(50001)).toBeCloseTo(45000.9);
  });
});

describe('calcTotal', () => {
  test('計算多個品項的折扣、營業稅與總額', () => {
    const items = [
      { material: 'RC0402', quantity: 100, unitPrice: 20 },
      { material: 'RC0603', quantity: 50, unitPrice: 40 }
    ];

    expect(calcTotal(items)).toEqual({
      subtotal: 4000,
      discounted: 4000,
      tax: 200,
      total: 4200
    });
  });

  test.each([
    [9999, 9999, 500, 10499],
    [10000, 9500, 475, 9975],
    [50000, 45000, 2250, 47250],
    [50001, 45001, 2250, 47251]
  ])('小計 %i 時計算正確折扣與稅額', (subtotal, discounted, tax, total) => {
    expect(calcTotal([{ material: 'RC0402', quantity: 1, unitPrice: subtotal }])).toEqual({
      subtotal,
      discounted,
      tax,
      total
    });
  });

  test('空訂單的金額皆為 0', () => {
    expect(calcTotal([])).toEqual({
      subtotal: 0,
      discounted: 0,
      tax: 0,
      total: 0
    });
  });

  test('包含不合法品項時應拋出錯誤', () => {
    expect(() => calcTotal([{ material: 'RC0402', quantity: 0, unitPrice: 2 }]))
      .toThrow('Invalid order item');
  });
});
