import { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { CheckCircleIcon, AlertCircleIcon, XIcon } from '../components/Icons';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = crypto.randomUUID();
      setToasts((current) => [...current, { id, message, type }]);
      setTimeout(() => dismissToast(id), 4500);
    },
    [dismissToast]
  );

  return (
    <ToastContext value={showToast}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const isError = toast.type === 'error';
            const Icon = isError ? AlertCircleIcon : CheckCircleIcon;
            return (
              <m.div
                key={toast.id}
                role={isError ? 'alert' : 'status'}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                className="card pointer-events-auto flex w-full max-w-sm items-start gap-3 p-4 shadow-xl"
              >
                <Icon className={`mt-0.5 size-5 shrink-0 ${isError ? 'text-red-500' : 'text-emerald-500'}`} />
                <p className="flex-1 text-sm">{toast.message}</p>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  className="text-muted rounded-md hover:text-zinc-900 dark:hover:text-white"
                  aria-label="Dismiss notification"
                >
                  <XIcon className="size-4" />
                </button>
              </m.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
