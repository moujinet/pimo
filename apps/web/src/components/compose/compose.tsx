import { LucideAtSign, LucideImagePlus, LucidePaperclip, LucideSendHorizontal } from "lucide-react";
import { useState } from "react";
import { useEmoji } from "~/hooks/use-emoji";
import { EmojiPicker } from "../emoji/emoji-picker";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "../ui/input-group";

export function Compose() {
  const [input, setInput] = useState("");
  const { ref, saveCursor, insertEmoji } = useEmoji();

  return (
    <InputGroup className="dark:has-[[data-slot=input-group-control]:focus-visible]:border-primary/60 dark:has-[[data-slot=input-group-control]:focus-visible]:ring-primary/30">
      <InputGroupTextarea
        ref={ref}
        value={input}
        placeholder="The idea now is..."
        className="p-4 min-h-28"
        onChange={(e) => setInput(e.target.value)}
        onSelect={saveCursor}
        onKeyUp={saveCursor}
        onClick={saveCursor}
      />
      <InputGroupAddon align="block-end">
        <EmojiPicker onSelect={(emoji) => insertEmoji(emoji, input, setInput)} />
        <InputGroupButton size="icon-sm">
          <LucideImagePlus size={16} />
        </InputGroupButton>
        <InputGroupButton size="icon-sm">
          <LucidePaperclip size={16} />
        </InputGroupButton>
        <InputGroupButton size="icon-sm">
          <LucideAtSign size={16} />
        </InputGroupButton>
        <InputGroupButton variant="default" size="sm" className="ml-auto">
          <LucideSendHorizontal size={16} />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
