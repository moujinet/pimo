import { Link, LinkProps } from "@tanstack/react-router";
import { ClassValue } from "clsx";
import { cn } from "~/lib/utils";

interface NavSideItemProps extends LinkProps {
  label: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: ClassValue;
}

export function NavSideItem({ label, icon, children, to, className, ...props }: NavSideItemProps) {
  return (
    <Link
      to={to}
      className={cn(
        "group flex items-center p-2 text-shadow-xs transition-colors hover:text-primary active:text-primary",
        className,
      )}
      aria-label={label}
      {...props}
    >
      <span className="flex items-center gap-3">
        <span className="opacity-60 group-hover:text-primary group-hover:opacity-100">{icon}</span>
        <span>{label}</span>
      </span>
      {children}
    </Link>
  );
}
