import { RiGithubFill } from "@remixicon/react";
import { LucideCircleDot, LucideGitFork, LucideStar, LucideUsersRound } from "lucide-react";

export function CodebaseCard() {
  return (
    <div className="flex flex-col gap-4 px-6 py-4 rounded-lg border dark:border-border/50 bg-linear-to-br from-card to-background">
      <div className="flex justify-between">
        <div className="flex flex-col gap-1">
          <h3 className="font-bold">milla-jovovich/mempalace</h3>
          <p className="text-sm text-muted-foreground">
            The highest-scoring Al memory system everbenchmarked.And it's free.
          </p>
        </div>
        <RiGithubFill size={48} className="opacity-25" />
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <LucideUsersRound size={14} />
          <span>8</span>
        </div>
        <div className="flex items-center gap-2">
          <LucideCircleDot size={14} />
          <span>3</span>
        </div>
        <div className="flex items-center gap-2">
          <LucideStar size={14} />
          <span>1k</span>
        </div>
        <div className="flex items-center gap-2">
          <LucideGitFork size={14} />
          <span>128</span>
        </div>
      </div>
    </div>
  );
}
