import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Root } from './app/Root';
import { registerServiceWorker } from './app/registerServiceWorker';
import { applyTheme, savedTheme } from './app/theme';
import './styles/themes.css';
import './styles/global.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

applyTheme(savedTheme());

createRoot(container).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);

registerServiceWorker();
