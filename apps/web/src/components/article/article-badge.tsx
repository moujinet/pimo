import { MemoBadge } from "../memo/memo-badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export function ArticleBadge() {
  return (
    <MemoBadge label="Introduction to subagents">
      <Avatar className="size-3">
        <AvatarImage src="https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/themes/3gufixqhei80k/favicon.1749519148.ico" />
        <AvatarFallback>AI</AvatarFallback>
      </Avatar>
    </MemoBadge>
  );
}
