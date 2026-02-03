function calculateParkingCost(minutes, ratePerHour) {
  if (minutes < 0 || ratePerHour < 0) {
    throw new Error('Время и тариф не могут быть отрицательными');
  }

  // первые 15 минут бесплатно
  if (minutes <= 15) {
    return 0;
  }

  const hours = Math.ceil(minutes / 60);
  return hours * ratePerHour;
}

module.exports = calculateParkingCost;
