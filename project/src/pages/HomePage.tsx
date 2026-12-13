import { Link } from 'react-router-dom';
import { Target, LineChart, Gauge, Table2, Home as HomeIcon, ArrowRight } from 'lucide-react';
import { useProject } from '@/state/ProjectContext';
import { StatsCards } from '@/components/StatsCards';

const navCards = [
  { to: '/', label: 'Home', icon: HomeIcon, description: 'Project overview and how linear regression works.' },
  { to: '/predict', label: 'Score Prediction', icon: Target, description: 'Enter study hours and get an estimated exam score.' },
  { to: '/visualization', label: 'Visualization', icon: LineChart, description: 'Scatter plots, regression line and comparisons.' },
  { to: '/performance', label: 'Model Performance', icon: Gauge, description: 'MAE, MSE, RMSE and R² explained simply.' },
  { to: '/dataset', label: 'Student Dataset', icon: Table2, description: 'All 15 synthetic records with train/test split.' },
];

export default function HomePage() {
  const { stats } = useProject();

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-br from-sky-800 to-slate-900 px-6 py-10 text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Machine Learning Project</p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Student Exam Score Prediction</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-100 sm:text-base">
          Welcome! This application predicts a student's exam score from the number of hours they study, using a Simple
          Linear Regression model trained on a small synthetic dataset. Everything you see — statistics, charts and
          accuracy scores — is calculated live from the actual dataset and the trained model. The data is clearly
          illustrative dummy data, created for learning; it is not real student records.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">Explore the Application</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {navCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                  <card.icon className="h-5 w-5" />
                </span>
                <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-sky-600" />
              </div>
              <p className="mt-3 font-semibold text-slate-800">{card.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">What is Simple Linear Regression?</h3>
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 sm:text-base">
          Linear regression is one of the simplest machine learning models. Imagine drawing the single straight line that
          best fits the points on a scatter chart of study hours versus exam scores. That line follows the equation{' '}
          <span className="font-mono font-semibold text-slate-800">score = m × hours + c</span>, where{' '}
          <span className="font-medium text-slate-800">m</span> (the slope) is how many extra marks each additional hour is
          worth, and <span className="font-medium text-slate-800">c</span> (the intercept) is the expected score with zero
          study. Once the line is learned from past data, we can plug any new number of hours into the equation to estimate
          a score.
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">Dataset Summary</h3>
        <p className="text-sm text-slate-500">Calculated live from all {stats.count} records in student_scores.csv.</p>
        <StatsCards stats={stats} />
      </section>
    </div>
  );
}
