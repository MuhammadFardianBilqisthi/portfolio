import { useEffect } from 'react';
import { Link } from 'react-router';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page not found';
  }, []);

  return (
    <div className="container-page flex min-h-[80vh] flex-col items-center justify-center pt-16 text-center">
      <p className="font-heading text-8xl font-bold text-accent-600 dark:text-accent-400">404</p>
      <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
      <p className="text-muted mt-2">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
