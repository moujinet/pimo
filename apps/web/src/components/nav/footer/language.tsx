import { LucideLanguages } from "lucide-react";
import { NavFooterButton } from "./button";

export function NavFooterLanguage() {
  return (
    <NavFooterButton title="Display Language">
      <LucideLanguages size={16} />
    </NavFooterButton>
  );
}
