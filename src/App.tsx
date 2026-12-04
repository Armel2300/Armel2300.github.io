import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '@/components/feedback';
import { Layout } from '@/components/layout/Layout';
import { ScrollManager } from '@/components/layout/ScrollManager';
import { DesignPage } from '@/pages/DesignPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { ProjectPage } from '@/pages/ProjectPage';

/**
 * Coque applicative : le layout global entoure les pages du portfolio.
 * `/design` est une page temporaire du design system (étape 3, supprimée à l'étape 20)
 * et reste rendue hors du layout pour conserver ses propres contrôles.
 */
export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ToastProvider>
        <ScrollManager />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="/design" element={<DesignPage />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
