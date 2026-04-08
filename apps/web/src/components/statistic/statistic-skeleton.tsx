import { Skeleton } from "../ui/skeleton";

export function StatisticSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="w-15 h-5" />
      <Skeleton className="w-8 h-2.5" />
    </div>
  );
}
