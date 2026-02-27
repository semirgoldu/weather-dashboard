import { Skeleton } from "@/components/ui/skeleton";

export default function WeatherSkeleton() {
  return (
    <div className="space-y-4">
      {/* Current weather skeleton */}
      <div className="rounded-2xl p-6 bg-white/10 space-y-4">
        <div className="flex justify-between">
          <div className="space-y-2">
            <Skeleton className="h-7 w-32 bg-white/20" />
            <Skeleton className="h-4 w-20 bg-white/20" />
          </div>
          <Skeleton className="h-16 w-16 rounded-full bg-white/20" />
        </div>
        <Skeleton className="h-16 w-40 bg-white/20" />
        <div className="grid grid-cols-3 gap-4 pt-4">
          <Skeleton className="h-10 bg-white/20 rounded-lg" />
          <Skeleton className="h-10 bg-white/20 rounded-lg" />
          <Skeleton className="h-10 bg-white/20 rounded-lg" />
        </div>
      </div>

      {/* Chart skeleton */}
      <div className="rounded-2xl p-6 bg-white/10">
        <Skeleton className="h-4 w-36 bg-white/20 mb-4" />
        <Skeleton className="h-40 w-full bg-white/20 rounded-lg" />
      </div>

      {/* Daily skeleton */}
      <div className="rounded-2xl p-6 bg-white/10 space-y-3">
        <Skeleton className="h-4 w-28 bg-white/20 mb-4" />
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-full bg-white/20 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
