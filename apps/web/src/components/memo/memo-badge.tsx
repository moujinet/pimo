import { ClassValue } from "clsx";
import { cn } from "~/lib/utils";
import { Badge } from "../ui/badge";

interface MemoBadgeProps {
  label: string;
  children?: React.ReactNode;
  className?: ClassValue;
}

export function MemoBadge({ label, children, className }: MemoBadgeProps) {
  return (
    <Badge aria-label={label} variant="outline" className={cn("px-1 gap-1.5", className)}>
      {children}
      <span className="max-w-25 truncate">{label}</span>
    </Badge>
  );
}
