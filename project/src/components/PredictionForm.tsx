import { useState } from 'react';
import { predict, type LinearModel } from '@/lib/regression';

interface Props {
  model: LinearModel;
  maxHours: number;
}

export function PredictionForm({ model, maxHours }: Props) {
  const [hours, setHours] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    const value = Number(hours);
    if (hours.trim() === '') {
      setError('Please enter the number of hours studied.');
      return;
    }
    if (Number.isNaN(value)) {
      setError('Please enter a valid number, for example 4 or 4.5.');
      return;
    }
    if (value < 0) {
      setError('Study hours cannot be negative. Please enter 0 or a positive number.');
      return;
    }
    if (value > maxHours) {
      setError(
        `This model learned from students who studied between 0 and ${maxHours} hours. Please enter a value in that range.`,
      );
      return;
    }
    setError(null);
    setResult(predict(model, value));
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-slate-800">Predict an Exam Score</h3>
      <p className="mt-1 text-sm text-slate-500">
        Enter how many hours a student studied and the trained model will estimate their exam score.
      </p>
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <label htmlFor="hours" className="text-sm font-medium text-slate-700 sm:w-40">
          Study Hours
        </label>
        <input
          id="hours"
          type="number"
          step="0.5"
          min="0"
          max={maxHours}
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          placeholder="e.g. 4"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 transition-colors"
        >
          Predict
        </button>
      </div>
      {error && (
        <p className="mt-3 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-sm text-rose-700" role="alert">
          {error}
        </p>
      )}
      {result !== null && !error && (
        <div className="mt-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3" role="status">
          <p className="text-sm text-emerald-800">
            Predicted exam score for {Number(hours)} hours of study:{' '}
            <span className="text-xl font-bold text-emerald-900">{result.toFixed(1)}</span> marks
          </p>
        </div>
      )}
    </form>
  );
}
