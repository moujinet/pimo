import type { Tooltip as TooltipPrimitive } from "radix-ui";
import { Tooltip as TooltipRoot, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface TooltipProps {
  children: React.ReactNode;
  content: string | React.ReactNode;
  side?: TooltipPrimitive.TooltipContentProps["side"];
  sideOffset?: TooltipPrimitive.TooltipContentProps["sideOffset"];
  disabled?: boolean;
  asChild?: boolean;
  className?: string;
}

export function Tooltip({
  children,
  content,
  side,
  sideOffset = 8,
  disabled,
  asChild,
  className,
}: TooltipProps) {
  return (
    <TooltipRoot disableHoverableContent={disabled}>
      <TooltipTrigger className={className} asChild={asChild}>
        {children}
      </TooltipTrigger>
      <TooltipContent side={side} sideOffset={sideOffset} className="text-xs">
        {content}
      </TooltipContent>
    </TooltipRoot>
  );
}
