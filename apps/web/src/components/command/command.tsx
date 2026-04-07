import { useState } from "react";
import { CommandPanel } from "./command-panel";
import { CommandTrigger } from "./command-trigger";

export function Command() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CommandTrigger onFocus={() => setOpen(true)} />
      <CommandPanel open={open} onOpenChange={setOpen} />
    </>
  );
}
