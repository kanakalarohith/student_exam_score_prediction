export interface Point {
  x: number;
  y: number;
}

export interface LinearModel {
  slope: number;
  intercept: number;
}

export interface RegressionMetrics {
  mae: number;
  mse: number;
  rmse: number;
  r2: number;
}

export function predict(model: LinearModel, x: number): number {
  return model.slope * x + model.intercept;
}

export function fitLinearRegression(points: Point[]): LinearModel {
  if (points.length < 2) {
    throw new Error('At least 2 data points are required to fit a line.');
  }
  const n = points.length;
  const meanX = points.reduce((sum, p) => sum + p.x, 0) / n;
  const meanY = points.reduce((sum, p) => sum + p.y, 0) / n;
  let covariance = 0;
  let variance = 0;
  for (const p of points) {
    covariance += (p.x - meanX) * (p.y - meanY);
    variance += (p.x - meanX) ** 2;
  }
  if (variance === 0) {
    throw new Error('Cannot fit a line: all study hour values are identical.');
  }
  const slope = covariance / variance;
  const intercept = meanY - slope * meanX;
  return { slope, intercept };
}

export function evaluate(model: LinearModel, points: Point[]): RegressionMetrics {
  if (points.length === 0) {
    throw new Error('Cannot evaluate a model on an empty test set.');
  }
  const n = points.length;
  const meanY = points.reduce((sum, p) => sum + p.y, 0) / n;
  let sumAbsError = 0;
  let sumSquaredError = 0;
  let totalVariation = 0;
  for (const p of points) {
    const predicted = predict(model, p.x);
    const error = p.y - predicted;
    sumAbsError += Math.abs(error);
    sumSquaredError += error ** 2;
    totalVariation += (p.y - meanY) ** 2;
  }
  const mae = sumAbsError / n;
  const mse = sumSquaredError / n;
  const rmse = Math.sqrt(mse);
  const r2 = totalVariation === 0 ? 1 : 1 - sumSquaredError / totalVariation;
  return { mae, mse, rmse, r2 };
}

// Deterministic pseudo-random shuffle so the 80:20 split is reproducible
// on every load (same behaviour as setting random_state in scikit-learn).
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function trainTestSplit(
  points: Point[],
  testRatio: number,
  seed: number,
): { train: Point[]; test: Point[] } {
  const shuffled = [...points];
  const random = mulberry32(seed);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const testSize = Math.max(1, Math.round(shuffled.length * testRatio));
  return {
    train: shuffled.slice(testSize),
    test: shuffled.slice(0, testSize),
  };
}
