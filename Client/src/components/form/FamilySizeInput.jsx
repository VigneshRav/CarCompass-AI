export default function FamilySizeInput({ value, onChange, error }) {
  return (
    <div>
      <label htmlFor="familySize" className="mb-1.5 block text-sm font-medium text-slate-700">
        Family Size
      </label>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(2, value - 1))}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-lg font-medium hover:bg-slate-50"
        >
          −
        </button>
        <span className="w-12 text-center text-lg font-semibold text-brand-700">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(8, value + 1))}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-lg font-medium hover:bg-slate-50"
        >
          +
        </button>
        <span className="text-sm text-slate-500">people</span>
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
