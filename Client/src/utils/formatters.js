export const formatPrice = (amount) => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const formatPercentage = (value) => `${value}%`;

export const formatMileage = (mileage, fuelType) => {
  if (fuelType === 'electric') {
    return `${mileage} km range`;
  }
  return `${mileage} kmpl`;
};

export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
