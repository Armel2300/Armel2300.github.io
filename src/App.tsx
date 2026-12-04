import { BrowserRouter, Routes } from 'react-router-dom';

/**
 * Coque applicative minimale de l'étape 2 : routage uniquement.
 * Les pages et composants visuels sont ajoutés dans les étapes suivantes.
 */
export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes />
    </BrowserRouter>
  );
}

export default App;
