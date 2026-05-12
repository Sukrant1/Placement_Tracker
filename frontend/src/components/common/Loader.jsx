/**
 * Skeleton loader components for loading states
 */
export function SkeletonCard() {
  return (
    <div className="rounded-xl p-5 bg-dark-700/50 animate-pulse">
      <div className="skeleton h-4 w-3/4 mb-3" />
      <div className="skeleton h-3 w-1/2 mb-4" />
      <div className="skeleton h-3 w-full mb-2" />
      <div className="skeleton h-3 w-2/3" />
    </div>
  );
}

export function SkeletonStat() {
  return (
    <div className="rounded-xl p-5 bg-dark-700/50 animate-pulse">
      <div className="skeleton h-3 w-1/3 mb-3" />
      <div className="skeleton h-8 w-1/2 mb-2" />
      <div className="skeleton h-2 w-2/3" />
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="rounded-lg p-4 bg-dark-700/50 animate-pulse flex gap-4">
          <div className="skeleton h-4 w-1/4" />
          <div className="skeleton h-4 w-1/5" />
          <div className="skeleton h-4 w-1/6" />
          <div className="skeleton h-4 w-1/4" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonKanban() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="min-w-[280px] rounded-xl p-4 bg-dark-700/30">
          <div className="skeleton h-5 w-1/2 mb-4" />
          {[...Array(3)].map((_, j) => (
            <div key={j} className="skeleton h-24 w-full mb-3 rounded-lg" />
          ))}
        </div>
      ))}
    </div>
  );
}
