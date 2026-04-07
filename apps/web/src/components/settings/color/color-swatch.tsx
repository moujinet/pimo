import { cn } from "~/lib/utils";

interface ColorSwatchProps extends React.ComponentProps<"button"> {
  label?: string;
  color: string;
  children?: React.ReactNode;
}

export function ColorSwatch({ label, color, className, children, ...props }: ColorSwatchProps) {
  return (
    <button
      aria-label={label}
      className={cn("size-6 rounded-full", className)}
      style={{ backgroundColor: color }}
      {...props}
    >
      {children}
    </button>
  );
}
