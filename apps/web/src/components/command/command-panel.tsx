import {
  LucideFeather,
  LucideGitBranch,
  LucideHash,
  LucideImagePlay,
  LucideLineChart,
  LucideLink,
  LucideNewspaper,
  LucideSend,
  LucideSettings,
} from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "../ui/command";
import { Dialog } from "../ui/dialog";

export function CommandPanel(
  props: React.ComponentProps<typeof Dialog> & {
    title?: string;
    description?: string;
    className?: string;
    showCloseButton?: boolean;
  },
) {
  return (
    <CommandDialog {...props}>
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigation">
            <CommandItem>
              <LucideSend />
              <span>Timeline</span>
              <CommandShortcut>⌘H</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <LucideFeather />
              <span>Memos</span>
            </CommandItem>
            <CommandItem>
              <LucideNewspaper />
              <span>Articles</span>
            </CommandItem>
            <CommandItem>
              <LucideImagePlay />
              <span>Medias</span>
            </CommandItem>
            <CommandItem>
              <LucideGitBranch />
              <span>Repos</span>
            </CommandItem>
            <CommandItem>
              <LucideLink />
              <span>Links</span>
            </CommandItem>
            <CommandItem>
              <LucideHash />
              <span>Hashtags</span>
              <CommandShortcut>⌘H</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <LucideLineChart />
              <span>Insights</span>
              <CommandShortcut>⌘I</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <LucideSettings />
              <span>Settings</span>
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
