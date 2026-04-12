import { cn } from "@/lib/utils";

export function SkeletonShimmer({ className }: { className?: string }) {
  return <div className={cn("skeleton-shimmer rounded-xl", className)} />;
}

export function SkeletonKPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[14px]">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="bg-card rounded-xl border border-border p-6 space-y-3">
          <SkeletonShimmer className="h-3 w-20" />
          <SkeletonShimmer className="h-8 w-28" />
          <SkeletonShimmer className="h-3 w-16" />
          <SkeletonShimmer className="h-3 w-40" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="p-4 space-y-3">
        <SkeletonShimmer className="h-4 w-full" />
        {Array.from({ length: rows }).map((_, i) => (
          <SkeletonShimmer key={i} className="h-10 w-full" />
        ))}
      </div>
    </div>
  );
}

export function SkeletonSignalCards({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-card rounded-xl border border-border p-4 space-y-2">
          <div className="flex items-center gap-2">
            <SkeletonShimmer className="h-5 w-16 rounded-full" />
            <SkeletonShimmer className="h-3 w-12" />
          </div>
          <SkeletonShimmer className="h-4 w-3/4" />
          <SkeletonShimmer className="h-3 w-full" />
        </div>
      ))}
    </div>
  );
}
