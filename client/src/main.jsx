import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import store from './store';
import { setTheme } from './store/slices/themeSlice';
import App from './App';
import './index.css';

const theme = localStorage.getItem('theme') || 'dark';
store.dispatch(setTheme(theme));

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <BrowserRouter>
          <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-gray-950">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          }>
            <App />
          </Suspense>
          <Toaster
            position="top-right"
            toastOptions={{
              className: 'glass-card !bg-gray-900/90 !text-white',
              duration: 4000,
            }}
          />
        </BrowserRouter>
      </HelmetProvider>
    </Provider>
  </StrictMode>
);
