import { useState } from 'react';
import { fetchRecommendations } from '../api/recommendations.js';
import { validatePreferences } from '../utils/validators.js';

export const useRecommendations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const submitPreferences = async (preferences) => {
    const validationErrors = validatePreferences(preferences);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setError(null);
      return null;
    }

    setFieldErrors({});
    setLoading(true);
    setError(null);

    try {
      const result = await fetchRecommendations(preferences);
      sessionStorage.setItem('carcompass_results', JSON.stringify(result));
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, fieldErrors, submitPreferences };
};
