// Input berlabel dengan pesan error dan petunjuk; as = 'input' | 'textarea' | 'select'
export default function FormField({ label, name, error, hint, as = 'input', className = '', children, ...props }) {
  const Component = as;
  const errorId = `${name}-error`;
  const hintId = `${name}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <Component
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-[15px] transition outline-none placeholder:text-zinc-400 focus:ring-4 dark:bg-zinc-900 dark:placeholder:text-zinc-500 ${
          error
            ? 'border-red-500 focus:ring-red-500/15'
            : 'border-zinc-300 focus:border-accent-500 focus:ring-accent-500/15 dark:border-zinc-700'
        } ${className}`}
        {...props}
      >
        {children}
      </Component>
      {hint && !error && (
        <p id={hintId} className="text-muted mt-1.5 text-xs">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
