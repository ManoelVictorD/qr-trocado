import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// Só os subconjuntos latinos: o pacote completo emitiria cirílico/
// vietnamita no dist e estouraria o orçamento de performance.
import '@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2';
import '@fontsource-variable/archivo/files/archivo-latin-ext-wght-normal.woff2';
import '@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2';
import '@fontsource-variable/caveat/files/caveat-latin-ext-wght-normal.woff2';
import App from './App';

// Frame-buster: script classico no <head> (public/frame-buster.js),
// antes deste modulo — ver index.html.

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root não encontrado.');
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
