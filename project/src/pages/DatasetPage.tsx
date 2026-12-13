import { useProject } from '@/state/ProjectContext';
import { DatasetTable } from '@/components/DatasetTable';
import { StatsCards } from '@/components/StatsCards';

export default function DatasetPage() {
  const { rows, stats } = useProject();

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-800">
        <strong className="font-semibold">Synthetic dummy data.</strong> All {stats.count} records below are illustrative
        values invented for this learning project. They are not real student results. Study hours range from{' '}
        {stats.minHours} to {stats.maxHours}.
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Basic Statistics</h2>
        <StatsCards stats={stats} />
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Dataset Records (student_scores.csv)</h2>
        <p className="text-sm text-slate-500">
          The Split column shows which students the model trained on (80%) and which were held back for testing (20%).
        </p>
        <DatasetTable rows={rows} />
      </section>
    </div>
  );
}
