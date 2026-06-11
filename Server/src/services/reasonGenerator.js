import { formatINR } from '../utils/normalizeScore.js';

const REASON_LABELS = {
  budget: 'Budget fit',
  fuel: 'Fuel type match',
  family: 'Seating capacity',
  usage: 'Driving usage fit',
  safety: 'Safety rating',
  mileage: 'Fuel efficiency',
};

export const generateKeyReasons = (breakdown, preferences, car, limit = 3) => {
  const sorted = Object.entries(breakdown)
    .filter(([, value]) => value.score > 0)
    .sort((a, b) => b[1].weighted - a[1].weighted)
    .slice(0, limit);

  return sorted.map(([dimension, value]) => {
    if (value.reason) return value.reason;
    return `${REASON_LABELS[dimension]} scored ${Math.round(value.score)}%`;
  });
};

export const buildDimensionReasons = {
  budget: (score, car, preferences) => {
    if (score >= 90) return `Well within your ${formatINR(preferences.budget)} budget at ${formatINR(car.price)}`;
    if (score >= 70) return `Fits your ${formatINR(preferences.budget)} budget at ${formatINR(car.price)}`;
    if (score >= 40) return `Slightly above budget at ${formatINR(car.price)}`;
    return `Over your ${formatINR(preferences.budget)} budget`;
  },
  fuel: (score, car) => {
    if (score >= 100) return `Matches your preferred ${car.fuelType} fuel type`;
    return `Different fuel type (${car.fuelType})`;
  },
  family: (score, car, preferences) => {
    if (score >= 100) return `Comfortably seats ${car.seatingCapacity} for your family of ${preferences.familySize}`;
    if (score >= 60) return `Seats ${car.seatingCapacity} — close to your family size of ${preferences.familySize}`;
    return `Only ${car.seatingCapacity} seats for a family of ${preferences.familySize}`;
  },
  usage: (score, car, preferences) => {
    const usageLabel = preferences.drivingUsage;
    if (score >= 85) return `Excellent for ${usageLabel} driving`;
    if (score >= 65) return `Good for ${usageLabel} driving conditions`;
    return `Moderate fit for ${usageLabel} driving`;
  },
  safety: (score, car) => {
    if (score >= 80) return `Strong safety rating (${car.safetyRating}/5)`;
    if (score >= 50) return `Decent safety rating (${car.safetyRating}/5)`;
    return `Safety rating of ${car.safetyRating}/5`;
  },
  mileage: (score, car) => {
    if (score >= 80) return `Excellent mileage at ${car.mileage} kmpl`;
    if (score >= 50) return `Good mileage at ${car.mileage} kmpl`;
    return `Mileage of ${car.mileage} kmpl`;
  },
};
