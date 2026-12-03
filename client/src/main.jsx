import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { LazyMotion, MotionConfig } from 'framer-motion';
import { ToastProvider } from './context/ToastContext';
import App from './App';
import './index.css';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((module) => module.default);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* reducedMotion="user": animasi dimatikan jika pengguna memilih "kurangi gerakan" di OS */}
      <MotionConfig reducedMotion="user">
        {/* LazyMotion: fitur animasi diunduh terpisah agar bundle awal lebih kecil */}
        <LazyMotion features={loadMotionFeatures} strict>
          <ToastProvider>
            <App />
          </ToastProvider>
        </LazyMotion>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>
);
