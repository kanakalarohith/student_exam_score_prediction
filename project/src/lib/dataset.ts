import rawCsv from '@/data/student_scores.csv?raw';

export interface StudentRecord {
  id: string;
  hours: number;
  score: number;
}

export interface DatasetStats {
  count: number;
  avgHours: number;
  avgScore: number;
  highestScore: number;
  lowestScore: number;
  minHours: number;
  maxHours: number;
}

export function parseStudentCsv(csv: string): StudentRecord[] {
  const lines = csv
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (lines.length < 2) {
    throw new Error('The dataset file appears to be empty.');
  }
  const header = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const idCol = header.indexOf('student_id');
  const hoursCol = header.indexOf('study_hours');
  const scoreCol = header.indexOf('exam_score');
  if (idCol === -1 || hoursCol === -1 || scoreCol === -1) {
    throw new Error('The dataset must contain Student_ID, Study_Hours and Exam_Score columns.');
  }
  const records: StudentRecord[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim());
    const hours = Number(cols[hoursCol]);
    const score = Number(cols[scoreCol]);
    if (!Number.isFinite(hours) || !Number.isFinite(score)) {
      throw new Error(`Row ${i} has a non-numeric value in Study_Hours or Exam_Score.`);
    }
    records.push({ id: cols[idCol], hours, score });
  }
  return records;
}

export function computeStats(records: StudentRecord[]): DatasetStats {
  const count = records.length;
  const hours = records.map((r) => r.hours);
  const scores = records.map((r) => r.score);
  return {
    count,
    avgHours: hours.reduce((a, b) => a + b, 0) / count,
    avgScore: scores.reduce((a, b) => a + b, 0) / count,
    highestScore: Math.max(...scores),
    lowestScore: Math.min(...scores),
    minHours: Math.min(...hours),
    maxHours: Math.max(...hours),
  };
}

export function loadStudentDataset(): StudentRecord[] {
  return parseStudentCsv(rawCsv);
}
