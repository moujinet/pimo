import { ClassValue } from "clsx";
import { LucideFeather, LucideGitBranch, LucideNewspaper, LucidePaperclip } from "lucide-react";
import { cn } from "~/lib/utils";
import { Badge } from "../ui/badge";

type MemoIndicatorType = "memo" | "article" | "repo" | "file";

interface MemoIndicatorPreset {
  type: MemoIndicatorType;
  color: string;
  icon: React.ReactNode;
}

const defaultPreset: MemoIndicatorPreset = {
  type: "memo",
  color: "text-primary",
  icon: <LucideFeather />,
};

const presets: Array<MemoIndicatorPreset> = [
  defaultPreset,
  {
    type: "article",
    color: "text-sky-700 dark:text-sky-400",
    icon: <LucideNewspaper />,
  },
  {
    type: "repo",
    color: "text-indigo-700 dark:text-indigo-400",
    icon: <LucideGitBranch />,
  },
  {
    type: "file",
    color: "text-pink-700 dark:text-pink-400",
    icon: <LucidePaperclip />,
  },
];

export function MemoIndicator({ type, className }: { type: string; className?: ClassValue }) {
  const preset = presets.find((m) => m.type === type) || defaultPreset;

  return (
    <Badge
      aria-label={preset.type}
      variant="secondary"
      className={cn("px-1", preset.color, className)}
    >
      {preset.icon}
    </Badge>
  );
}
