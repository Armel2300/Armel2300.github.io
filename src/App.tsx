import { LazyMotion, MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '@/components/feedback';
import { Layout } from '@/components/layout/Layout';
import { ScrollManager } from '@/components/layout/ScrollManager';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectPage } from '@/pages/ProjectPage';

const loadMotionFeatures = () => import('@/lib/motionFeatures').then((mod) => mod.default);

const PrivacyPage = lazy(() =>
  import('@/pages/PrivacyPage').then((mod) => ({ default: mod.PrivacyPage })),
);

function RouteFallback() {
  return <div className="min-h-[75vh]" aria-hidden="true" />;
}

/** Coque applicative : le layout global entoure toutes les pages du portfolio. */
export function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ToastProvider>
            <ScrollManager />
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects/:slug" element={<ProjectPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </ToastProvider>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
