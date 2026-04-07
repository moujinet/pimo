import { Link, LinkProps } from "@tanstack/react-router";
import { ClassValue } from "clsx";
import { LucideChevronRight } from "lucide-react";
import { cn } from "~/lib/utils";

export interface SettingsNavItemProps extends LinkProps {
  title: string;
  icon: React.ReactNode;
  className?: ClassValue;
}

export function SettingsNavItem({ title, icon, className, ...props }: SettingsNavItemProps) {
  return (
    <Link
      className={cn(
        "flex justify-between items-center p-4 text-sm rounded-xl data-[status=active]:not-aria-disabled:text-primary hover:not-aria-disabled:bg-accent/20 aria-disabled:select-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="flex items-center gap-3">
        {icon}
        {title}
      </span>
      <LucideChevronRight size={14} />
    </Link>
  );
}
