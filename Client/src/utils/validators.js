import { BUDGET_MIN, BUDGET_MAX } from '../constants/formOptions.js';

export const validatePreferences = (preferences) => {
  const errors = {};

  if (!preferences.budget || preferences.budget < BUDGET_MIN || preferences.budget > BUDGET_MAX) {
    errors.budget = `Budget must be between ${BUDGET_MIN.toLocaleString('en-IN')} and ${BUDGET_MAX.toLocaleString('en-IN')}`;
  }

  if (!preferences.fuelType) {
    errors.fuelType = 'Please select a fuel type';
  }

  if (!preferences.familySize || preferences.familySize < 2 || preferences.familySize > 8) {
    errors.familySize = 'Family size must be between 2 and 8';
  }

  if (!preferences.drivingUsage) {
    errors.drivingUsage = 'Please select your driving usage';
  }

  if (preferences.safetyPriority < 1 || preferences.safetyPriority > 10) {
    errors.safetyPriority = 'Safety priority must be between 1 and 10';
  }

  if (preferences.mileagePriority < 1 || preferences.mileagePriority > 10) {
    errors.mileagePriority = 'Mileage priority must be between 1 and 10';
  }

  return errors;
};
