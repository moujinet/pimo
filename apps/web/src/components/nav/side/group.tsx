import { ClassValue } from "clsx";
import { LucideChevronRight } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "~/components/ui/collapsible";
import { cn } from "~/lib/utils";

interface NavSideGroupProps {
  title?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: ClassValue;
}

export function NavSideGroup({ defaultOpen, title, className, children }: NavSideGroupProps) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <div className="flex items-center justify-between">
        {title}
        <CollapsibleTrigger
          aria-label="Toggle"
          className="p-1.5 rounded-full opacity-40 transition-[rotate,opacity] hover:opacity-100 hover:bg-accent/70 data-open:rotate-90"
        >
          <LucideChevronRight size={16} />
          <span className="sr-only">Toggle</span>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent
        className={cn(
          "mt-2 will-change-transform overflow-hidden data-open:animate-collapsible-down data-closed:animate-collapsible-up",
          className,
        )}
      >
        <nav className="flex flex-col gap-1 px-3 py-4 border border-primary/12 bg-linear-to-br from-primary/10 to-transparent rounded-lg backdrop-blur-3xl">
          {children}
        </nav>
      </CollapsibleContent>
    </Collapsible>
  );
}
