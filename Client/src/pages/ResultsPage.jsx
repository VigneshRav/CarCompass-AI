import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import CarCard from '../components/results/CarCard.jsx';
import Button from '../components/ui/Button.jsx';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [results, setResults] = useState(location.state);

  useEffect(() => {
    if (!results) {
      const stored = sessionStorage.getItem('carcompass_results');
      if (stored) {
        setResults(JSON.parse(stored));
      } else {
        navigate('/');
      }
    }
  }, [results, navigate]);

  if (!results) {
    return null;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Your Top 3 Matches</h2>
          <p className="mt-1 text-slate-500">
            Based on your preferences, here are the best cars for you.
          </p>
        </div>
        <Link to="/">
          <Button variant="secondary">Adjust Preferences</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {results.recommendations.map((rec) => (
          <CarCard key={rec.car._id || rec.rank} recommendation={rec} />
        ))}
      </div>
    </div>
  );
}
