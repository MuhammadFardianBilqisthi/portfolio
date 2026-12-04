import { AlertCircleIcon, InboxIcon, RefreshIcon } from './Icons';

// Tampilan untuk kondisi error atau data kosong
// titleAs: tingkat heading judul; pakai 'h1' jika pesan ini satu-satunya isi halaman
export default function StateMessage({ type = 'empty', title, titleAs: Title = 'h3', message, onRetry, children }) {
  const Icon = type === 'error' ? AlertCircleIcon : InboxIcon;

  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      <span
        className={`mb-4 grid size-12 place-items-center rounded-full ${
          type === 'error'
            ? 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400'
            : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
        }`}
      >
        <Icon className="size-6" />
      </span>
      <Title className="text-lg font-semibold">{title}</Title>
      {message && <p className="text-muted mt-1 max-w-sm text-sm">{message}</p>}
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-outline mt-5">
          <RefreshIcon className="size-4" /> Try again
        </button>
      )}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
