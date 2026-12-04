import Skeleton from '../../components/Skeleton';

export default function ListSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3" aria-label="Loading data">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="card flex items-center gap-4 p-4">
          <Skeleton className="size-12 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
