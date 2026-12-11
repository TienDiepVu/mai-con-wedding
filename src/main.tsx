import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { weddingConfig } from './config/weddingConfig';
import './index.css';
import App from './App';

document.documentElement.dataset.theme = weddingConfig.theme;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
