import { formatPrice } from '../../utils/formatters.js';
import { BUDGET_MIN, BUDGET_MAX } from '../../constants/formOptions.js';

export default function BudgetInput({ value, onChange, error }) {
  return (
    <div>
      <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-slate-700">
        Budget
      </label>
      <input
        id="budget"
        type="range"
        min={BUDGET_MIN}
        max={BUDGET_MAX}
        step={50000}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-brand-600"
      />
      <div className="mt-1 flex justify-between text-sm">
        <span className="font-semibold text-brand-700">{formatPrice(value)}</span>
        <span className="text-slate-400">
          {formatPrice(BUDGET_MIN)} – {formatPrice(BUDGET_MAX)}
        </span>
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
