import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary';
import { withSlash } from './lib/paths';

// Someone who typed or was sent an address without the trailing slash: show the
// canonical form before the router reads it, so what they copy and share from
// here on is the address that opens the right page.
const { pathname, search, hash } = window.location;
if (withSlash(pathname) !== pathname) {
  window.history.replaceState(window.history.state, '', withSlash(pathname) + search + hash);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </ErrorBoundary>
  </StrictMode>
);
