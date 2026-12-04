import { createContext, useCallback, useContext, useState } from 'react';
import { api } from '../lib/api';
import { useToast } from '../context/ToastContext';

const STORAGE_KEY = 'admin_session';
const AuthContext = createContext(null);

// Baca waktu kedaluwarsa dari payload JWT (bagian tengah token, format base64url)
function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

function loadSession() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return session?.token && !isTokenExpired(session.token) ? session : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const showToast = useToast();
  const [session, setSession] = useState(loadSession);

  const login = async (email, password) => {
    const data = await api('/auth/login', { method: 'POST', body: { email, password } });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setSession(data);
  };

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSession(null);
  }, []);

  // Request ke API dengan token admin; logout otomatis jika token ditolak
  const request = useCallback(
    async (path, options = {}) => {
      try {
        return await api(path, { ...options, token: session?.token });
      } catch (error) {
        if (error.status === 401) {
          logout();
          showToast('Session expired, please log in again.', 'error');
        }
        throw error;
      }
    },
    [session, logout, showToast]
  );

  return (
    <AuthContext value={{ admin: session?.admin, isLoggedIn: Boolean(session), login, logout, request }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
