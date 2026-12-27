import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/oswald/500.css';
import '@fontsource/oswald/600.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/courier-prime/400.css';
import '@fontsource/courier-prime/700.css';
import '@fontsource/caveat/600.css';
import './gaya.css';
import App from './App.jsx';
import JagaError from './bagian/JagaError.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <JagaError>
      <App />
    </JagaError>
  </StrictMode>,
);
