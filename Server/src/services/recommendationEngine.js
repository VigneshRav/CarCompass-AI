import { SCORING_WEIGHTS } from '../utils/scoringWeights.js';
import { normalizeScore } from '../utils/normalizeScore.js';
import { buildDimensionReasons } from './reasonGenerator.js';

const scoreBudget = (car, budget) => {
  if (car.price <= budget) {
    const savingsRatio = (budget - car.price) / budget;
    return Math.min(100, 80 + savingsRatio * 40);
  }
  const overRatio = (car.price - budget) / budget;
  return Math.max(0, 60 - overRatio * 120);
};

const scoreFuel = (car, fuelType) => {
  if (car.fuelType === fuelType) return 100;
  if (
    (fuelType === 'hybrid' && car.fuelType === 'electric') ||
    (fuelType === 'electric' && car.fuelType === 'hybrid')
  ) {
    return 60;
  }
  return 0;
};

const scoreFamily = (car, familySize) => {
  if (car.seatingCapacity >= familySize) return 100;
  const deficit = familySize - car.seatingCapacity;
  return Math.max(0, 100 - deficit * 35);
};

const scoreUsage = (car, drivingUsage) => {
  if (drivingUsage === 'city') return (car.cityScore / 10) * 100;
  if (drivingUsage === 'highway') return (car.highwayScore / 10) * 100;
  return (((car.cityScore + car.highwayScore) / 2) / 10) * 100;
};

const scoreSafety = (car, safetyPriority, maxSafety) => {
  const base = (car.safetyRating / 5) * 100;
  const priorityMultiplier = 0.5 + safetyPriority / 20;
  const normalized = (car.safetyRating / maxSafety) * 100;
  return base * 0.5 + normalized * 0.5 * priorityMultiplier;
};

const scoreMileage = (car, mileagePriority, maxMileage) => {
  const base = (car.mileage / maxMileage) * 100;
  const priorityMultiplier = 0.5 + mileagePriority / 20;
  return base * priorityMultiplier;
};

const scoreCar = (car, preferences, datasetMeta) => {
  const dimensions = {
    budget: scoreBudget(car, preferences.budget),
    fuel: scoreFuel(car, preferences.fuelType),
    family: scoreFamily(car, preferences.familySize),
    usage: scoreUsage(car, preferences.drivingUsage),
    safety: scoreSafety(car, preferences.safetyPriority, datasetMeta.maxSafety),
    mileage: scoreMileage(car, preferences.mileagePriority, datasetMeta.maxMileage),
  };

  const breakdown = {};
  let total = 0;

  for (const [key, score] of Object.entries(dimensions)) {
    const weighted = score * SCORING_WEIGHTS[key];
    const reason = buildDimensionReasons[key](score, car, preferences);
    breakdown[key] = { score, weighted, reason };
    total += weighted;
  }

  return {
    car,
    matchPercentage: normalizeScore(total),
    breakdown,
  };
};

export const getRecommendations = (cars, preferences, limit = 3) => {
  const datasetMeta = {
    maxMileage: Math.max(...cars.map((c) => c.mileage)),
    maxSafety: Math.max(...cars.map((c) => c.safetyRating)),
  };

  const scored = cars
    .map((car) => scoreCar(car, preferences, datasetMeta))
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, limit);

  return scored.map((item, index) => ({
    rank: index + 1,
    car: item.car,
    matchPercentage: item.matchPercentage,
    breakdown: item.breakdown,
  }));
};
