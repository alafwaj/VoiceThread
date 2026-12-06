// Starting point of the interface: puts the App component on the page.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
// Poppins, the font in Rayyan's design. It is bundled with the app, so it
// also works without internet on the demo laptop. Only the Latin letters are
// loaded, to keep the app small.
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
