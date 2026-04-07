import { LucideKeyboard } from "lucide-react";
import { NavFooterButton } from "./button";

export function NavFooterMagicKeys() {
  return (
    <NavFooterButton title="Keyboard Shortcuts">
      <LucideKeyboard size={16} />
    </NavFooterButton>
  );
}
