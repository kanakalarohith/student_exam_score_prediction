import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ProjectProvider } from '@/state/ProjectContext';
import HomePage from '@/pages/HomePage';
import ScorePredictionPage from '@/pages/ScorePredictionPage';
import VisualizationPage from '@/pages/VisualizationPage';
import ModelPerformancePage from '@/pages/ModelPerformancePage';
import DatasetPage from '@/pages/DatasetPage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ProjectProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="predict" element={<ScorePredictionPage />} />
            <Route path="visualization" element={<VisualizationPage />} />
            <Route path="performance" element={<ModelPerformancePage />} />
            <Route path="dataset" element={<DatasetPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </ProjectProvider>
    </BrowserRouter>
  </StrictMode>,
);
