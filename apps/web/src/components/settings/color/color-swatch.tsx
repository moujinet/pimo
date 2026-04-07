import { CommonTooltip } from "~/components/common/tooltip";
import { cn } from "~/lib/utils";

interface ColorSwatchProps extends React.ComponentProps<"button"> {
  label?: string;
  color: string;
  children?: React.ReactNode;
}

export function ColorSwatch({ label, color, className, children, ...props }: ColorSwatchProps) {
  return (
    <CommonTooltip content={label} asChild>
      <button
        aria-label={label}
        className={cn("size-6 rounded-2xl transition-colors ring-current hover:ring-2", className)}
        style={{ backgroundColor: color }}
        {...props}
      >
        {children}
      </button>
    </CommonTooltip>
  );
}
