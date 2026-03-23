export const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`animate-pulse bg-gray-700/50 rounded ${className}`} />
);

export const MineralCardSkeleton = () => (
  <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-5 space-y-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Skeleton className="w-12 h-12 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-16 h-3" />
        </div>
      </div>
      <div className="space-y-2 text-right">
        <Skeleton className="w-20 h-5 ml-auto" />
        <Skeleton className="w-12 h-3 ml-auto" />
      </div>
    </div>
    <div className="flex items-center justify-between">
      <Skeleton className="w-16 h-4" />
      <Skeleton className="w-24 h-10" />
    </div>
    <div className="flex justify-between pt-3 border-t border-gray-700/50">
      <Skeleton className="w-16 h-3" />
      <Skeleton className="w-28 h-3" />
    </div>
  </div>
);

export const OverviewCardSkeleton = () => (
  <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-5 space-y-3">
    <Skeleton className="w-24 h-3" />
    <Skeleton className="w-32 h-7" />
    <Skeleton className="w-20 h-3" />
  </div>
);

export const DetailPageSkeleton = () => (
  <div className="space-y-6">
    <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-8">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Skeleton className="w-16 h-16 rounded-2xl" />
          <div className="space-y-2">
            <Skeleton className="w-40 h-8" />
            <Skeleton className="w-24 h-4" />
          </div>
        </div>
        <div className="space-y-2 text-right">
          <Skeleton className="w-36 h-10" />
          <Skeleton className="w-20 h-5 ml-auto" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mt-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-gray-900/50 rounded-xl p-4 space-y-2">
            <Skeleton className="w-16 h-3" />
            <Skeleton className="w-24 h-6" />
          </div>
        ))}
      </div>
    </div>
    <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-6">
      <Skeleton className="w-full h-64" />
    </div>
  </div>
);
