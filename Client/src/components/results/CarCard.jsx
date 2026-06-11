import { formatPrice, formatMileage } from '../../utils/formatters.js';
import MatchBadge from './MatchBadge.jsx';
import KeyReasonsList from './KeyReasonsList.jsx';

export default function CarCard({ recommendation }) {
  const { rank, car, matchPercentage, keyReasons } = recommendation;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="aspect-video w-full overflow-hidden bg-slate-100">
        {car.imageUrl ? (
          <img
            src={car.imageUrl}
            alt={`${car.brand} ${car.name}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">No image</div>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {car.brand}
            </p>
            <h3 className="text-lg font-bold text-slate-900">
              {car.name}
            </h3>
          </div>
          <MatchBadge percentage={matchPercentage} rank={rank} />
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-xs text-slate-400">Price</p>
            <p className="font-semibold text-slate-800">{formatPrice(car.price)}</p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-xs text-slate-400">Mileage</p>
            <p className="font-semibold text-slate-800">
              {formatMileage(car.mileage, car.fuelType)}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-xs text-slate-400">Fuel</p>
            <p className="font-semibold capitalize text-slate-800">{car.fuelType}</p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-xs text-slate-400">Safety</p>
            <p className="font-semibold text-slate-800">{car.safetyRating}/5</p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-slate-700">Why this car?</p>
          <KeyReasonsList reasons={keyReasons} />
        </div>

        {car.features?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {car.features.slice(0, 4).map((feature) => (
              <span
                key={feature}
                className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700"
              >
                {feature}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
