import type { DatasetStats } from '@/lib/dataset';

interface Props {
  stats: DatasetStats;
}

const cards = [
  { key: 'count', label: 'Total Students', format: (s: DatasetStats) => String(s.count) },
  { key: 'avgHours', label: 'Average Study Hours', format: (s: DatasetStats) => `${s.avgHours.toFixed(1)} hrs` },
  { key: 'avgScore', label: 'Average Exam Score', format: (s: DatasetStats) => s.avgScore.toFixed(1) },
  { key: 'highestScore', label: 'Highest Exam Score', format: (s: DatasetStats) => String(s.highestScore) },
  { key: 'lowestScore', label: 'Lowest Exam Score', format: (s: DatasetStats) => String(s.lowestScore) },
] as const;

export function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {cards.map((c) => (
        <div key={c.key} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{c.label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">{c.format(stats)}</p>
        </div>
      ))}
    </div>
  );
}
