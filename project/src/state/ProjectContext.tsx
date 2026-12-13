import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { loadStudentDataset, computeStats, type StudentRecord, type DatasetStats } from '@/lib/dataset';
import { fitLinearRegression, evaluate, trainTestSplit, type LinearModel, type Point, type RegressionMetrics } from '@/lib/regression';

export interface DatasetRow extends Point {
  id: string;
  set: 'train' | 'test';
}

export interface PredictionEntry {
  hours: number;
  rawScore: number;
  score: number;
  capped: boolean;
  at: number;
}

interface ProjectState {
  records: StudentRecord[];
  stats: DatasetStats;
  rows: DatasetRow[];
  train: Point[];
  test: Point[];
  model: LinearModel;
  metrics: RegressionMetrics;
  history: PredictionEntry[];
  addPrediction: (entry: PredictionEntry) => void;
}

const ProjectContext = createContext<ProjectState | null>(null);

const TEST_RATIO = 0.2;
const SPLIT_SEED = 42;

function ProjectProvider({ children }: { children: ReactNode }) {
  const records = useMemo(() => loadStudentDataset(), []);
  const stats = useMemo(() => computeStats(records), [records]);
  const { train, test, model, metrics, rows } = useMemo(() => {
    const points: Point[] = records.map((r) => ({ x: r.hours, y: r.score }));
    const split = trainTestSplit(points, TEST_RATIO, SPLIT_SEED);
    const fitted = fitLinearRegression(split.train);
    const evaluated = evaluate(fitted, split.test);
    const testKeys = new Set(split.test.map((p) => `${p.x},${p.y}`));
    const tableRows: DatasetRow[] = records.map((r) => ({
      id: r.id,
      x: r.hours,
      y: r.score,
      set: testKeys.has(`${r.hours},${r.score}`) ? 'test' : 'train',
    }));
    return { ...split, model: fitted, metrics: evaluated, rows: tableRows };
  }, [records]);
  const [history, setHistory] = useState<PredictionEntry[]>([]);
  const addPrediction = (entry: PredictionEntry) => setHistory((prev) => [entry, ...prev].slice(0, 20));

  const value: ProjectState = {
    records,
    stats,
    rows,
    train,
    test,
    model,
    metrics,
    history,
    addPrediction,
  };
  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProject(): ProjectState {
  const ctx = useContext(ProjectContext);
  if (!ctx) {
    throw new Error('useProject must be used within ProjectProvider');
  }
  return ctx;
}

export { ProjectProvider };
