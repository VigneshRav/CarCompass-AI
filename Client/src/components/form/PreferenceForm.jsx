import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_PREFERENCES } from '../../constants/formOptions.js';
import { useRecommendations } from '../../hooks/useRecommendations.js';
import BudgetInput from './BudgetInput.jsx';
import FuelTypeSelect from './FuelTypeSelect.jsx';
import FamilySizeInput from './FamilySizeInput.jsx';
import DrivingUsageSelect from './DrivingUsageSelect.jsx';
import PrioritySlider from './PrioritySlider.jsx';
import Button from '../ui/Button.jsx';
import Spinner from '../ui/Spinner.jsx';

export default function PreferenceForm() {
  const navigate = useNavigate();
  const { loading, error, fieldErrors, submitPreferences } = useRecommendations();
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);

  const updateField = (field, value) => {
    setPreferences((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitPreferences(preferences);
    if (result) {
      navigate('/results', { state: result });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-xl font-bold text-slate-900">Tell us what you need</h2>
        <p className="mb-6 text-sm text-slate-500">
          Answer a few questions and we&apos;ll find your top 3 car matches.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <BudgetInput
              value={preferences.budget}
              onChange={(v) => updateField('budget', v)}
              error={fieldErrors.budget}
            />
          </div>

          <FuelTypeSelect
            value={preferences.fuelType}
            onChange={(v) => updateField('fuelType', v)}
            error={fieldErrors.fuelType}
          />

          <FamilySizeInput
            value={preferences.familySize}
            onChange={(v) => updateField('familySize', v)}
            error={fieldErrors.familySize}
          />

          <div className="sm:col-span-2">
            <DrivingUsageSelect
              value={preferences.drivingUsage}
              onChange={(v) => updateField('drivingUsage', v)}
              error={fieldErrors.drivingUsage}
            />
          </div>

          <PrioritySlider
            id="safetyPriority"
            label="Safety Priority"
            value={preferences.safetyPriority}
            onChange={(v) => updateField('safetyPriority', v)}
            error={fieldErrors.safetyPriority}
          />

          <PrioritySlider
            id="mileagePriority"
            label="Mileage Priority"
            value={preferences.mileagePriority}
            onChange={(v) => updateField('mileagePriority', v)}
            error={fieldErrors.mileagePriority}
          />
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full sm:w-auto">
        {loading ? (
          <span className="flex items-center gap-2">
            <Spinner size="sm" />
            Finding matches...
          </span>
        ) : (
          'Get My Top 3 Matches'
        )}
      </Button>
    </form>
  );
}
