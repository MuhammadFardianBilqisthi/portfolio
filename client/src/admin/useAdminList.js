import { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

// Mengambil daftar data untuk halaman admin; panggil reload() setelah tambah/ubah/hapus
export function useAdminList(path) {
  const { request } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false;
    setError(null);

    request(path)
      .then((data) => !ignore && setItems(data))
      .catch((err) => !ignore && setError(err))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [path, request, reloadCount]);

  return { items, loading, error, reload: () => setReloadCount((count) => count + 1) };
}
