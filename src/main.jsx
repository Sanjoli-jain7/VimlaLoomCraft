import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/variables.css';
import './styles/global.css';
import './styles/editorial-image.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Built pages already contain their HTML (see scripts/prerender.mjs), so
// React takes that over. Anything else is rendered from scratch.
const path = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.dataset.route === path) {
  hydrateRoot(root, app);
} else {
  root.innerHTML = '';
  createRoot(root).render(app);
}
