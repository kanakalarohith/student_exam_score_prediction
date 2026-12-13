import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Home, Target, LineChart, Gauge, Table2, GraduationCap, Menu, X } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/predict', label: 'Score Prediction', icon: Target },
  { to: '/visualization', label: 'Visualization', icon: LineChart },
  { to: '/performance', label: 'Model Performance', icon: Gauge },
  { to: '/dataset', label: 'Student Dataset', icon: Table2 },
];

const pageTitles: Record<string, string> = {
  '/': 'Home',
  '/predict': 'Score Prediction',
  '/visualization': 'Visualization',
  '/performance': 'Model Performance',
  '/dataset': 'Student Dataset',
};

export function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const titleKey = pathname.startsWith('/predict')
    ? '/predict'
    : pathname.startsWith('/visualization')
      ? '/visualization'
      : pathname.startsWith('/performance')
        ? '/performance'
        : pathname.startsWith('/dataset')
          ? '/dataset'
          : '/';

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white">
          <GraduationCap className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm font-bold text-white leading-tight">Student Score Predictor</p>
          <p className="text-xs text-slate-400">Simple Linear Regression</p>
        </div>
      </div>
      <nav className="mt-2 flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-sky-600/20 text-sky-300 border-l-2 border-sky-400'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white border-l-2 border-transparent'
              }`
            }
          >
            <item.icon className="h-[18px] w-[18px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-800 px-5 py-4">
        <p className="text-xs leading-relaxed text-slate-500">
          Illustrative synthetic data. Predictions are estimates from a trained regression model, not real student records.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-slate-900 lg:block">{sidebar}</aside>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-slate-900 shadow-xl">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setOpen(true)}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                aria-label="Open navigation menu"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              <h1 className="text-base font-semibold text-slate-900 sm:text-lg">{pageTitles[titleKey]}</h1>
            </div>
            <span className="hidden items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-700 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Model trained and ready
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 bg-white py-4">
          <p className="mx-auto max-w-6xl px-4 text-xs text-slate-500">
            Student Exam Score Prediction — educational project using clearly-labelled synthetic data (student_scores.csv).
          </p>
        </footer>
      </div>
    </div>
  );
}

