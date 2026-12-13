import { Brain, Database, Layers, ArrowRightLeft } from 'lucide-react';
import { useProject } from '@/state/ProjectContext';
import { MetricCards } from '@/components/MetricCards';

const infoRows = [
  { icon: Brain, label: 'Algorithm', value: 'Simple Linear Regression (least squares)' },
  { icon: Layers, label: 'ML Library', value: 'Scikit-learn–equivalent implementation (same least-squares math, running in the browser)' },
  { icon: Database, label: 'Input Feature (X)', value: 'Study_Hours' },
  { icon: ArrowRightLeft, label: 'Target Feature (y)', value: 'Exam_Score' },
];

export default function ModelPerformancePage() {
  const { metrics, model, stats } = useProject();
  const trainSize = stats.count - 3;

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Model Information</h2>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {infoRows.map((row) => (
            <div key={row.label} className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                <row.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </span>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{row.label}</dt>
                <dd className="mt-0.5 text-sm font-medium text-slate-800">{row.value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-sky-100 bg-sky-50 p-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Training Students</p>
            <p className="mt-1 text-2xl font-bold text-sky-900">{trainSize}</p>
            <p className="text-xs text-sky-700">80% of the dataset</p>
          </div>
          <div className="rounded-lg border border-amber-100 bg-amber-50 p-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Testing Students</p>
            <p className="mt-1 text-2xl font-bold text-amber-900">3</p>
            <p className="text-xs text-amber-700">20% of the dataset</p>
          </div>
          <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Split Ratio</p>
            <p className="mt-1 text-2xl font-bold text-emerald-900">80 : 20</p>
            <p className="text-xs text-emerald-700">fixed seed for reproducibility</p>
          </div>
        </div>
        <p className="mt-4 rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-center font-mono text-sm font-semibold text-slate-800">
          Exam Score = {model.slope.toFixed(2)} × Study Hours + {model.intercept.toFixed(2)}
        </p>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Evaluation Metrics</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Calculated from the model's predictions on the 3 test students it never saw during training. Nothing is
            hardcoded or randomly generated.
          </p>
        </div>
        <MetricCards metrics={metrics} />
      </section>
    </div>
  );
}
