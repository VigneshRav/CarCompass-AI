export default function MatchBadge({ percentage, rank }) {
  const getColor = () => {
    if (percentage >= 85) return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    if (percentage >= 70) return 'bg-brand-100 text-brand-700 border-brand-200';
    return 'bg-amber-100 text-amber-700 border-amber-200';
  };

  return (
    <div className="flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
        #{rank}
      </span>
      <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${getColor()}`}>
        {percentage}% Match
      </span>
    </div>
  );
}
