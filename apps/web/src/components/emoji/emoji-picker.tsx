import { LucideSmilePlus } from "lucide-react";
import { useState } from "react";
import {
  EmojiPickerContent,
  EmojiPicker as EmojiPickerRoot,
  EmojiPickerSearch,
} from "../ui/emoji-picker";
import { InputGroupButton } from "../ui/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

export function EmojiPicker({ onSelect }: { onSelect?: (emoji: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover onOpenChange={setIsOpen} open={isOpen}>
      <PopoverTrigger asChild>
        <InputGroupButton size="icon-sm" className="aria-expanded:text-primary">
          <LucideSmilePlus size={16} />
        </InputGroupButton>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-fit p-0">
        <EmojiPickerRoot
          className="h-67.5"
          onEmojiSelect={({ emoji }) => {
            setIsOpen(false);
            onSelect?.(emoji);
          }}
        >
          <EmojiPickerSearch />
          <EmojiPickerContent />
        </EmojiPickerRoot>
      </PopoverContent>
    </Popover>
  );
}
