import { ClassValue } from "clsx";
import { cn } from "~/lib/utils";
import { Skeleton } from "../ui/skeleton";

export function HeatmapSkeleton({ className }: { className?: ClassValue }) {
  return (
    <div className={cn("grid grid-cols-12 gap-1", className)}>
      {Array.from({ length: 60 }).map((_, idx) => (
        <Skeleton key={idx} className="size-4 rounded-sm" />
      ))}
    </div>
  );
}
