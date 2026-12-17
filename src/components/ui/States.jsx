import { AlertTriangle, PackageOpen } from 'lucide-react';

export function SkeletonGrid({ count = 8, className = 'grid-cols-2 lg:grid-cols-4' }) {
  return (
    <div className={`grid gap-5 sm:gap-6 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-3xl bg-white p-3 shadow-card">
          <div className="skeleton aspect-[4/3] w-full" />
          <div className="space-y-3 p-3">
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-3 w-1/2" />
            <div className="skeleton h-5 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title = 'Nothing here yet', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
      <PackageOpen className="mb-4 text-ink/30" size={44} />
      <h3 className="text-xl font-bold">{title}</h3>
      {message && <p className="mt-2 max-w-md text-sm text-ink/60">{message}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong while loading data.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-crimson/20 bg-white px-6 py-16 text-center">
      <AlertTriangle className="mb-4 text-crimson" size={44} />
      <h3 className="text-xl font-bold">We couldn&apos;t load this</h3>
      <p className="mt-2 max-w-md text-sm text-ink/60">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-outline mt-6">
          Try again
        </button>
      )}
    </div>
  );
}
