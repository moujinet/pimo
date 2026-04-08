import { ClassValue } from "clsx";
import { formatDistanceToNow } from "date-fns/formatDistanceToNow";
import { cn } from "~/lib/utils";

export function TimeAgo({ date, className }: { date: Date; className?: ClassValue }) {
  const label = formatDistanceToNow(date, { addSuffix: true });

  return (
    <time title={new Date(date).toISOString()} className={cn(className)}>
      {label}
    </time>
  );
}
