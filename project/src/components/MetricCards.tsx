import type { RegressionMetrics } from '@/lib/regression';

interface Props {
  metrics: RegressionMetrics;
}

const metricInfo = [
  {
    key: 'mae' as const,
    label: 'MAE',
    full: 'Mean Absolute Error',
    explain: 'On average, how many marks the prediction misses by. A MAE of 3 means predictions are usually about 3 marks off.',
  },
  {
    key: 'mse' as const,
    label: 'MSE',
    full: 'Mean Squared Error',
    explain: 'Like MAE but each miss is squared, so big mistakes are punished much more. The units are "marks squared", which is why RMSE is easier to read.',
  },
  {
    key: 'rmse' as const,
    label: 'RMSE',
    full: 'Root Mean Squared Error',
    explain: 'The square root of MSE, back in normal marks. Smaller than MSE and easier to compare with real scores.',
  },
  {
    key: 'r2' as const,
    label: 'R²',
    full: 'R-squared (Goodness of fit)',
    explain: 'How much of the pattern the model explains, from 0 to 1. An R² of 0.95 means study hours explain 95% of the score differences.',
  },
];

export function MetricCards({ metrics }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metricInfo.map((m) => (
        <div key={m.key} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col">
          <div className="flex items-baseline justify-between">
            <span className="text-lg font-semibold text-slate-800">{m.label}</span>
            <span className="text-2xl font-bold text-sky-700">
              {m.key === 'r2' ? metrics.r2.toFixed(3) : metrics[m.key].toFixed(2)}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wide">{m.full}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{m.explain}</p>
        </div>
      ))}
    </div>
  );
}
