import {
  LucideActivity,
  LucideCopy,
  LucideEllipsis,
  LucideLayers,
  LucidePenLine,
  LucideSparkles,
  LucideTrash,
  LucideWaypoints,
} from "lucide-react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";

export function MemoCardActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-xs" className="text-muted-foreground">
          <LucideEllipsis size={14} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          <LucideSparkles className="text-primary" />
          Chat with AI
          <div className="ml-auto size-2 rounded-full bg-lime-500 ring" />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LucideLayers />
          View collects
          <Badge variant="outline" className="ml-auto">
            9
          </Badge>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LucideWaypoints />
          Graph
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LucideActivity />
          Insights
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LucideCopy />
          Copy
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LucidePenLine />
          Edit
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LucideTrash />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
