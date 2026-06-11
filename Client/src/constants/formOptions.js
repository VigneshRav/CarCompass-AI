export const FUEL_TYPES = [
  { value: 'petrol', label: 'Petrol' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'cng', label: 'CNG' },
  { value: 'electric', label: 'Electric' },
  { value: 'hybrid', label: 'Hybrid' },
];

export const DRIVING_USAGES = [
  { value: 'city', label: 'City (daily commute)' },
  { value: 'highway', label: 'Highway (long drives)' },
  { value: 'mixed', label: 'Mixed (city + highway)' },
];

export const DEFAULT_PREFERENCES = {
  budget: 1000000,
  fuelType: 'petrol',
  familySize: 5,
  drivingUsage: 'city',
  safetyPriority: 7,
  mileagePriority: 7,
};

export const BUDGET_MIN = 300000;
export const BUDGET_MAX = 50000000;
