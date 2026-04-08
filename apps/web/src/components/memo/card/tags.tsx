import { Badge } from "../../ui/badge";

export function MemoCardTags() {
  return (
    <div className="flex gap-2">
      <Badge variant="ghost" className="text-muted-foreground" asChild>
        <a href="">#AI</a>
      </Badge>
      <Badge variant="ghost" className="text-muted-foreground" asChild>
        <a href="">#Harness</a>
      </Badge>
    </div>
  );
}
