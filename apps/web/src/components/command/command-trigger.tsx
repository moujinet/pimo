import { LucideSearch } from "lucide-react";
import { FocusEventHandler } from "react";
import { useKbd } from "~/hooks/use-kbd";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { Kbd, KbdGroup } from "../ui/kbd";

export function CommandTrigger({ onFocus }: { onFocus?: FocusEventHandler }) {
  const { getKbdKey } = useKbd();
  const metaKey = getKbdKey("meta");

  return (
    <InputGroup>
      <InputGroupInput placeholder="Search..." onFocus={onFocus} />
      <InputGroupAddon>
        <LucideSearch />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <KbdGroup>
          <Kbd>{metaKey}</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  );
}
