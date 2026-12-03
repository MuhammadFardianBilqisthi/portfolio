export default function Skeleton({ className = '', style }) {
  return <div style={style} className={`animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800 ${className}`} />;
}
