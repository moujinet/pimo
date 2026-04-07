import { cn } from "~/lib/utils";

interface RadiusSwitchProps {
  items: string[];
  current?: string;
  onChange?: (value: string) => void;
}

export function RadiusSwitch({ items, current, onChange }: RadiusSwitchProps) {
  return (
    <div className="grid grid-cols-5 gap-2 justify-items-stretch">
      {items.map((item) => {
        const isCurrent = current === item + "rem";

        return (
          <button
            key={item}
            className={cn("rounded h-10 border text-sm hover:bg-accent", {
              "ring-2 ring-primary": isCurrent,
            })}
            onClick={() => onChange?.(item + "rem")}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
