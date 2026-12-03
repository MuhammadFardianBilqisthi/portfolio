export default function IconButton({ label, variant = 'default', children, ...props }) {
  const colors =
    variant === 'danger'
      ? 'hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400'
      : 'hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white';

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`text-muted grid size-9 shrink-0 place-items-center rounded-full transition ${colors}`}
      {...props}
    >
      {children}
    </button>
  );
}
