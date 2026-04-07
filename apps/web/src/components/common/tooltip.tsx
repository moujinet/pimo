import type { Tooltip as TooltipPrimitive } from "radix-ui";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface CommonTooltipProps {
  children: React.ReactNode;
  content: string | React.ReactNode;
  side?: TooltipPrimitive.TooltipContentProps["side"];
  sideOffset?: TooltipPrimitive.TooltipContentProps["sideOffset"];
  disabled?: boolean;
  asChild?: boolean;
  className?: string;
}

export function CommonTooltip({
  children,
  content,
  side,
  sideOffset = 8,
  disabled,
  asChild,
  className,
}: CommonTooltipProps) {
  return (
    <Tooltip disableHoverableContent={disabled}>
      <TooltipTrigger className={className} asChild={asChild}>
        {children}
      </TooltipTrigger>
      <TooltipContent side={side} sideOffset={sideOffset} className="text-xs">
        {content}
      </TooltipContent>
    </Tooltip>
  );
}
