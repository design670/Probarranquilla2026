import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ToolsPage } from './ToolsPage';
import '../../styles/tokens.css';
import '../../styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToolsPage />
  </StrictMode>,
);
