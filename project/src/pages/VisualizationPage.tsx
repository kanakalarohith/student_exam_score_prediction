import { Link } from 'react-router-dom';
import { LineChart as LineChartIcon } from 'lucide-react';
import { useProject } from '@/state/ProjectContext';
import { predict } from '@/lib/regression';
import {
  ScatterChart,
  Scatter as ReScatter,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const axisStyle = { fontSize: 12, fill: '#475569' };

function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function VisualizationPage() {
  const { records, test, model, history } = useProject();
  const maxHours = Math.max(...records.map((r) => r.hours));
  const scatterData = records.map((r) => ({ hours: r.hours, score: r.score }));
  const regressionLine = [
    { hours: 0, score: Number(model.intercept.toFixed(2)) },
    { hours: maxHours, score: Number((model.slope * maxHours + model.intercept).toFixed(2)) },
  ];
  const comparisonData = [...test]
    .map((p) => {
      const student = records.find((r) => r.hours === p.x && r.score === p.y);
      return {
        name: student ? student.id : `x=${p.x}`,
        Actual: p.y,
        Predicted: Number(predict(model, p.x).toFixed(2)),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
  const historyData = [...history].reverse().map((h) => ({ hours: h.hours, score: h.score }));

  return (
    <div className="space-y-8">
      <ChartCard
        title="Chart 1 — Actual Student Performance"
        subtitle="Each dot is one student from the dataset: study hours on the bottom, exam score on the left."
      >
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ top: 10, right: 20, bottom: 25, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hours" type="number" domain={[0, Math.ceil(maxHours)]} name="Study Hours" tick={axisStyle} label={{ value: 'Study Hours', position: 'insideBottom', offset: -12, style: axisStyle }} />
            <YAxis domain={[0, 100]} name="Exam Score" tick={axisStyle} label={{ value: 'Exam Score', angle: -90, position: 'insideLeft', offset: 15, style: axisStyle }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(value, name) => [value, name]} labelFormatter={() => ''} />
            <Legend />
            <ReScatter name="Actual Exam Score" data={scatterData} dataKey="score" fill="#0ea5e9" />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Chart 2 — Regression Analysis"
        subtitle="The same actual scores with the trained regression line drawn through them."
      >
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ top: 10, right: 20, bottom: 25, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hours" type="number" domain={[0, Math.ceil(maxHours)]} tick={axisStyle} label={{ value: 'Study Hours', position: 'insideBottom', offset: -12, style: axisStyle }} />
            <YAxis domain={[0, 100]} tick={axisStyle} label={{ value: 'Exam Score', angle: -90, position: 'insideLeft', offset: 15, style: axisStyle }} />
            <Tooltip formatter={(value, name) => [value, name]} labelFormatter={() => ''} />
            <Legend />
            <ReScatter name="Actual Exam Score" data={scatterData} dataKey="score" fill="#0ea5e9" />
            <Line name="Regression Line (Model)" data={regressionLine} dataKey="score" stroke="#16a34a" strokeWidth={2} dot={false} />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Chart 3 — Actual vs Predicted (Test Set)"
        subtitle="For each held-out test student: the blue bar is the real score, the amber bar is the model's prediction."
      >
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={comparisonData} margin={{ top: 10, right: 20, bottom: 25, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={axisStyle} label={{ value: 'Test Student', position: 'insideBottom', offset: -12, style: axisStyle }} />
            <YAxis domain={[0, 100]} tick={axisStyle} label={{ value: 'Exam Score', angle: -90, position: 'insideLeft', offset: 15, style: axisStyle }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="Actual" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Predicted" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Chart 4 — Your Prediction History"
        subtitle="Scores the model predicted for study hours entered on the Score Prediction page, this session."
      >
        {historyData.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 py-12 text-center">
            <LineChartIcon className="h-8 w-8 text-slate-300" />
            <p className="mt-3 text-sm font-medium text-slate-600">No predictions yet</p>
            <p className="mt-1 text-sm text-slate-400">
              Make a prediction on the{' '}
              <Link to="/predict" className="font-medium text-sky-700 hover:underline">
                Score Prediction
              </Link>{' '}
              page and it will appear here.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={historyData} margin={{ top: 10, right: 20, bottom: 25, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="hours" tick={axisStyle} label={{ value: 'Study Hours You Entered', position: 'insideBottom', offset: -12, style: axisStyle }} />
              <YAxis domain={[0, 100]} tick={axisStyle} label={{ value: 'Predicted Score', angle: -90, position: 'insideLeft', offset: 15, style: axisStyle }} />
              <Tooltip formatter={(value) => [value, 'Predicted Score']} />
              <Bar dataKey="score" name="Predicted Score" fill="#16a34a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </ChartCard>
    </div>
  );
}
