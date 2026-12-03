import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: true, error: null, durationMs: null });
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false; // abaikan hasil jika komponen sudah unmount atau path berubah
    setState((prev) => ({ ...prev, loading: true, error: null }));
    const startedAt = performance.now(); // untuk menampilkan waktu respons API

    api(path)
      .then((data) => {
        if (!ignore) setState({ data, loading: false, error: null, durationMs: Math.round(performance.now() - startedAt) });
      })
      .catch((error) => !ignore && setState({ data: null, loading: false, error, durationMs: null }));

    return () => {
      ignore = true;
    };
  }, [path, reloadCount]);

  return { ...state, retry: () => setReloadCount((count) => count + 1) };
}
