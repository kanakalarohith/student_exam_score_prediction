import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Scatter } from 'recharts';
import type { Point } from '@/lib/regression';
import type { LinearModel } from '@/lib/regression';

export function ScatterRegressionChart({ points, model, maxHours }: { points: Point[]; model: LinearModel; maxHours: number }) {
  const linePoints = [
    { hours: 0, score: Number((model.intercept).toFixed(2)) },
    { hours: maxHours, score: Number((model.slope * maxHours + model.intercept).toFixed(2)) },
  ];
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="hours"
          type="number"
          domain={[0, Math.ceil(maxHours)]}
          label={{ value: 'Study Hours', position: 'insideBottom', offset: -10 }}
          stroke="#475569"
        />
        <YAxis
          dataKey="score"
          type="number"
          domain={[0, 100]}
          label={{ value: 'Exam Score', angle: -90, position: 'insideLeft', offset: 15 }}
          stroke="#475569"
        />
        <Tooltip
          contentStyle={{ borderRadius: 8, border: '1px solid #cbd5e1' }}
          formatter={(value, name) => [value, name === 'Exam Score' ? 'Exam Score' : 'Predicted Score']}
          labelFormatter={(label) => `${label} study hours`}
        />
        <Legend wrapperStyle={{ paddingTop: 8 }} />
        <Scatter name="Exam Score" data={points.map((p) => ({ hours: p.x, score: p.y }))} fill="#0ea5e9" />
        <Line name="Predicted Score" data={linePoints} dataKey="score" stroke="#16a34a" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function ActualVsPredictedChart({ points, model }: { points: Point[]; model: LinearModel }) {
  const data = points.map((p, i) => ({
    name: `S${String(i + 1).padStart(2, '0')}`,
    Actual: p.y,
    Predicted: Number((model.slope * p.x + model.intercept).toFixed(2)),
  }));
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="name" label={{ value: 'Test Student', position: 'insideBottom', offset: -10 }} stroke="#475569" />
        <YAxis
          dataKey="Actual"
          domain={[0, 100]}
          label={{ value: 'Exam Score', angle: -90, position: 'insideLeft', offset: 15 }}
          stroke="#475569"
        />
        <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <Legend wrapperStyle={{ paddingTop: 8 }} />
        <Line type="monotone" dataKey="Actual" stroke="#0ea5e9" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="Predicted" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
