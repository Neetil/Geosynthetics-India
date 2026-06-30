import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, GlobalStyles } from '@mui/material';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CssBaseline />
      <GlobalStyles styles={{ html: { scrollbarGutter: 'stable' }, body: { fontFamily: "'Segoe UI', system-ui, sans-serif" } }} />
      <App />
    </BrowserRouter>
  </StrictMode>,
);
