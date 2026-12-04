import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NotFoundPage from './pages/NotFoundPage';

// Kode admin dipisah ke file tersendiri dan hanya diunduh saat membuka /admin
const AdminApp = lazy(() => import('./admin/AdminApp'));

function FullPageSpinner() {
  return (
    <div className="grid min-h-screen place-items-center" role="status" aria-label="Loading">
      <span className="size-8 animate-spin rounded-full border-4 border-zinc-200 border-t-accent-600 dark:border-zinc-800" />
    </div>
  );
}

export default function App() {
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<FullPageSpinner />}>
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <>
      <Navbar />
      <main id="main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
            <Route path="/projects/:id" element={<PageTransition><ProjectDetailPage /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
