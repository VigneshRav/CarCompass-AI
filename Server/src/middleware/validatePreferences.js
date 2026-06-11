import { FUEL_TYPES, DRIVING_USAGES } from '../utils/scoringWeights.js';

export const validatePreferences = (req, res, next) => {
  const { budget, fuelType, familySize, drivingUsage, safetyPriority, mileagePriority } =
    req.body;

  const errors = [];

  if (typeof budget !== 'number' || budget < 300000 || budget > 50000000) {
    errors.push('budget must be a number between 300000 and 50000000');
  }

  if (!FUEL_TYPES.includes(fuelType)) {
    errors.push(`fuelType must be one of: ${FUEL_TYPES.join(', ')}`);
  }

  if (!Number.isInteger(familySize) || familySize < 2 || familySize > 8) {
    errors.push('familySize must be an integer between 2 and 8');
  }

  if (!DRIVING_USAGES.includes(drivingUsage)) {
    errors.push(`drivingUsage must be one of: ${DRIVING_USAGES.join(', ')}`);
  }

  if (!Number.isInteger(safetyPriority) || safetyPriority < 1 || safetyPriority > 10) {
    errors.push('safetyPriority must be an integer between 1 and 10');
  }

  if (!Number.isInteger(mileagePriority) || mileagePriority < 1 || mileagePriority > 10) {
    errors.push('mileagePriority must be an integer between 1 and 10');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};
