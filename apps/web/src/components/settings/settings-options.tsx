import { ClassValue } from "clsx";
import { cn } from "~/lib/utils";

export interface SettingsOption {
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value?: string;
}

interface SettingsOptionsProps {
  options: SettingsOption[];
  value?: string;
  className?: ClassValue;
  onChange?: (value: any) => void;
}

export function SettingsOptions({ options, value, className, onChange }: SettingsOptionsProps) {
  return (
    <div className={cn("grid grid-cols-5 gap-2 justify-items-stretch", className)}>
      {options.map((opt) => {
        const val = opt.value || opt.label;
        const isCurrent = value === val;

        return (
          <button
            key={val}
            className={cn(
              "flex items-center justify-center gap-2 rounded h-10 border text-sm hover:bg-accent",
              {
                "ring-2 ring-primary": isCurrent,
              },
            )}
            onClick={() => onChange?.(val)}
          >
            {opt.icon && <opt.icon size={16} />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
