import { useState } from 'react';
import { Target, AlertTriangle } from 'lucide-react';
import { useProject, type PredictionEntry } from '@/state/ProjectContext';
import { predict } from '@/lib/regression';

const MIN_HOURS = 0;

export default function ScorePredictionPage() {
  const { model, stats, history, addPrediction } = useProject();
  const [hours, setHours] = useState('');
  const [result, setResult] = useState<PredictionEntry | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const value = Number(hours);
    if (hours.trim() === '') {
      setError('Please enter the number of hours studied.');
      return;
    }
    if (Number.isNaN(value)) {
      setError('Please enter a valid number, for example 4 or 4.5.');
      return;
    }
    if (value < MIN_HOURS) {
      setError('Study hours cannot be negative. Please enter 0 or a positive number.');
      return;
    }
    if (value > stats.maxHours) {
      setError(
        `This model learned from students who studied between ${MIN_HOURS} and ${stats.maxHours} hours. Please enter a value in that range.`,
      );
      return;
    }
    const raw = predict(model, value);
    const capped = raw > 100 || raw < 0;
    const entry: PredictionEntry = {
      hours: value,
      rawScore: raw,
      score: Math.min(100, Math.max(0, raw)),
      capped,
      at: Date.now(),
    };
    addPrediction(entry);
    setResult(entry);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
            <Target className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Predict an Exam Score</h2>
            <p className="text-sm text-slate-500">
              Enter how many hours a student studied and the trained model will estimate their exam score.
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label htmlFor="hours" className="text-sm font-medium text-slate-700 sm:w-40">
            Study Hours
          </label>
          <input
            id="hours"
            type="number"
            step="0.5"
            min={MIN_HOURS}
            max={stats.maxHours}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            placeholder={`e.g. 4 (0 – ${stats.maxHours})`}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-sky-700 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
          >
            Predict Score
          </button>
        </form>

        {error && (
          <p className="mt-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </p>
        )}

        {result !== null && !error && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-5" role="status">
            <p className="text-sm font-medium text-emerald-700">Estimated Exam Score</p>
            <p className="mt-1 text-4xl font-bold text-emerald-900">{result.score.toFixed(1)}</p>
            <p className="mt-2 text-sm leading-relaxed text-emerald-800">
              A student who studies {result.hours} hours is predicted to score about {result.score.toFixed(1)} marks.
              {result.capped && ' This prediction was capped to the valid 0–100 score range.'}
            </p>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">The Prediction Equation</h3>
        <p className="mt-1 text-sm text-slate-500">Learned by the model from the training data (12 of 15 students).</p>
        <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center font-mono text-base font-semibold text-slate-800">
          Exam Score = {model.slope.toFixed(2)} × Study Hours + {model.intercept.toFixed(2)}
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
          <li>
            <span className="font-medium text-slate-800">Slope ({model.slope.toFixed(2)}):</span> each extra hour of study
            is associated with about {model.slope.toFixed(1)} more marks.
          </li>
          <li>
            <span className="font-medium text-slate-800">Intercept ({model.intercept.toFixed(2)}):</span> the starting
            point — the estimated score for zero hours of study.
          </li>
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Prediction History (This Session)</h3>
        {history.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            No predictions yet. Enter study hours above and your predictions will be listed here.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="py-2 pr-4">Study Hours</th>
                  <th className="py-2 pr-4">Predicted Score</th>
                  <th className="py-2">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((h) => (
                  <tr key={h.at}>
                    <td className="py-2 pr-4 text-slate-700">{h.hours}</td>
                    <td className="py-2 pr-4 font-semibold text-sky-700">{h.score.toFixed(1)}</td>
                    <td className="py-2 text-slate-500">{h.capped ? 'Capped to 0–100' : 'Within range'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
