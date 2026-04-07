import { LucideCheck } from "lucide-react";
import { cn } from "~/lib/utils";
import { ColorSwatch } from "./color-swatch";

interface ColorSwatchPickerProps {
  colors: Array<{
    label: string;
    color: string;
    value?: string;
  }>;
  value?: string;
  onChange?: (color: string) => void;
}

export function ColorSwatchPicker({ colors, value, onChange }: ColorSwatchPickerProps) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      {colors.map((c) => {
        const val = c.value === undefined ? c.color : c.value;
        const isCurrent = val === value;

        return (
          <div
            key={c.label}
            className={cn("p-0.75 rounded-3xl", { "ring-2 ring-(--ring-color)": isCurrent })}
            style={{ "--ring-color": c.color } as React.CSSProperties}
          >
            <ColorSwatch
              label={c.label}
              color={c.color}
              className="flex items-center justify-center"
              onClick={() => onChange?.(val)}
            >
              {isCurrent && <LucideCheck size={16} />}
            </ColorSwatch>
          </div>
        );
      })}
    </div>
  );
}
