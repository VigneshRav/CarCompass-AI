import PreferenceForm from '../components/form/PreferenceForm.jsx';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900">Confused about which car to buy?</h2>
        <p className="mt-2 text-slate-500">
          CarCompass AI analyzes your preferences and recommends the best matches for you.
        </p>
      </div>
      <PreferenceForm />
    </div>
  );
}
