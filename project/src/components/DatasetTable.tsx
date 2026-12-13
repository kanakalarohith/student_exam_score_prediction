import type { DatasetRow } from '@/state/ProjectContext';

interface Props {
  rows: DatasetRow[];
}

export function DatasetTable({ rows }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            {['Student ID', 'Study Hours', 'Exam Score', 'Split'].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-2.5 font-medium text-slate-700">{r.id}</td>
              <td className="px-4 py-2.5 text-slate-600">{r.x.toFixed(1)}</td>
              <td className="px-4 py-2.5 text-slate-600">{r.y}</td>
              <td className="px-4 py-2.5">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    r.set === 'test' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'
                  }`}
                >
                  {r.set === 'test' ? 'Test (20%)' : 'Train (80%)'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
