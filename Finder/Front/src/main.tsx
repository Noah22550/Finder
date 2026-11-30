import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render( //! (opérateur d'assertion non-nulle) garantit à TypeScript que l'élément #root existe bien dans le DOM.
  <StrictMode>
    <App />
  </StrictMode>,
);