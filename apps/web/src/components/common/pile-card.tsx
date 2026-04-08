import { ClassValue } from "clsx";
import { cn } from "~/lib/utils";

export function PileCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: ClassValue;
}) {
  return (
    <div className="relative">
      <div
        className={cn(
          "relative p-5 rounded-lg border text-card-foreground bg-linear-to-br from-card to-background z-3",
          className,
        )}
      >
        {children}
      </div>
      <div className="absolute rounded-lg border border-border/80 dark:border-border/50 h-4 w-[97%] bg-card ml-[1.5%] z-2 -translate-y-3" />
      <div className="absolute rounded-lg border border-border/70 dark:border-border/30 h-4 w-[93%] bg-card ml-[3.5%] -translate-y-2" />
    </div>
  );
}
