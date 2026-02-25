import { Skeleton } from '@/components/ui/skeleton'

export function DatagridSkeleton({ rows = 8, cols = 5 }: { rows?: number; cols?: number }) {
    return (
        <div className="space-y-2 p-4">
            {/* Toolbar skeleton */}
            <div className="flex items-center justify-between pb-2">
                <Skeleton className="h-8 w-52" />
                <Skeleton className="h-8 w-24" />
            </div>
            {/* Header skeleton */}
            <div className="flex gap-4 border-b pb-3">
                <Skeleton className="h-4 w-4" />
                {Array.from({ length: cols }).map((_, i) => (
                    <Skeleton key={i} className="h-4 flex-1" />
                ))}
            </div>
            {/* Row skeletons */}
            {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 py-2">
                    <Skeleton className="h-4 w-4" />
                    {Array.from({ length: cols }).map((_, j) => (
                        <Skeleton
                            key={j}
                            className="h-4 flex-1"
                            style={{ opacity: 1 - i * 0.08 }}
                        />
                    ))}
                </div>
            ))}
        </div>
    )
}