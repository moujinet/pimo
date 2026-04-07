import { CommonTooltip } from "~/components/common/tooltip";
import { cn } from "~/lib/utils";

interface NavFooterButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title?: string;
  children: React.ReactNode;
}

export function NavFooterButton({ title, children, className, ...props }: NavFooterButtonProps) {
  return (
    <CommonTooltip disabled={!title} content={title || ""} asChild>
      <button
        className={cn(
          "transition-colors hover:text-foreground/80 active:text-foreground",
          className,
        )}
        aria-label={title}
        {...props}
      >
        {children}
      </button>
    </CommonTooltip>
  );
}
