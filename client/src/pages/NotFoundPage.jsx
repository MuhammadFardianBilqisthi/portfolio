import { useEffect } from 'react';
import { Link } from 'react-router';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Halaman tidak ditemukan';
  }, []);

  return (
    <div className="container-page flex min-h-[80vh] flex-col items-center justify-center pt-16 text-center">
      <p className="font-heading text-8xl font-bold text-accent-600 dark:text-accent-400">404</p>
      <h1 className="mt-4 text-3xl font-bold">Halaman tidak ditemukan</h1>
      <p className="text-muted mt-2">Halaman yang kamu cari tidak ada atau sudah dipindahkan.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Kembali ke beranda
      </Link>
    </div>
  );
}
