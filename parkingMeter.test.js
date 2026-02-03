const calculateParkingCost = require('./parkingMeter');

describe('Функция расчета стоимости парковки', () => {

  // --- Позитивные сценарии ---
  test('10 минут — бесплатно', () => {
    expect(calculateParkingCost(10, 100)).toBe(0);
  });

  test('16 минут — оплата за 1 час', () => {
    expect(calculateParkingCost(16, 100)).toBe(100);
  });

  test('61 минута — оплата за 2 часа', () => {
    expect(calculateParkingCost(61, 100)).toBe(200);
  });

  // --- Граничные значения ---
  test('ровно 15 минут — бесплатно', () => {
    expect(calculateParkingCost(15, 100)).toBe(0);
  });

  // --- Негативные сценарии ---
  test('отрицательное время — ошибка', () => {
    expect(() => calculateParkingCost(-5, 100))
      .toThrow('Время и тариф не могут быть отрицательными');
  });

  test('отрицательный тариф — ошибка', () => {
    expect(() => calculateParkingCost(30, -50))
      .toThrow('Время и тариф не могут быть отрицательными');
  });

});
