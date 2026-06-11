export default function KeyReasonsList({ reasons }) {
  return (
    <ul className="space-y-2">
      {reasons.map((reason, index) => (
        <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
          <svg
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {reason}
        </li>
      ))}
    </ul>
  );
}
