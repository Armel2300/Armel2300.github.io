import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DesignPage } from '@/pages/DesignPage';

/**
 * Coque applicative : les pages du portfolio sont ajoutées aux étapes suivantes.
 * `/design` est une page temporaire du design system (étape 3, supprimée à l'étape 20).
 */
export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/design" element={<DesignPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
