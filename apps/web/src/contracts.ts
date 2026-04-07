import { LucideMonitor, LucideMoon, LucideSun } from "lucide-react";
import { SettingsOption } from "./components/settings/settings-options";

export const APP_BASE_NAME = "Pimo";
export const APP_STAGE_LABEL = import.meta.env.DEV ? "Dev" : "Alpha";
export const APP_DISPLAY_NAME = `${APP_BASE_NAME} (${APP_STAGE_LABEL})`;
export const APP_VERSION = import.meta.env.APP_VERSION || "0.0.0";
export const APP_COMMIT = import.meta.env.APP_COMMIT;
export const APP_COMMIT_SHORT = import.meta.env.APP_COMMIT_SHORT;
export const APP_COMMIT_TIME = import.meta.env.APP_COMMIT_TIME;

interface Color {
  label: string;
  color: string;
  value?: string;
}

export const DEFAULT_PRIMARY_COLOR = "oklch(0.7221 0.106 177.844)";

export const DEFAULT_PRIMARY_COLORS: Color[] = [
  { label: "Turquoise", color: DEFAULT_PRIMARY_COLOR },
  { label: "Cyan", color: "oklch(0.8203 0.141 210.487)" },
  { label: "Clay", color: "oklch(0.6724 0.131 38.756)" },
  { label: "Gold", color: "oklch(0.8868 0.182 95.33)" },
];

export const DEFAULT_NEUTRAL_COLORS: Color[] = [
  { label: "Default", color: "oklch(68.79% 0.006 247.907)", value: "" },
  { label: "Zinc", color: "oklch(70.5% 0.015 286.067)", value: "theme-zinc" },
  { label: "Neutral", color: "oklch(70.8% 0 0)", value: "theme-neutral" },
  { label: "Stone", color: "oklch(70.9% 0.01 56.259)", value: "theme-stone" },
  { label: "Taupe", color: "oklch(71.4% 0.014 41.2)", value: "theme-taupe" },
  { label: "Mauve", color: "oklch(71.1% 0.019 323.02)", value: "theme-mauve" },
  { label: "Mist", color: "oklch(72.3% 0.014 214.4)", value: "theme-mist" },
  { label: "Olive", color: "oklch(73.7% 0.021 106.9)", value: "theme-olive" },
];

export const DEFAULT_RADIUSES: SettingsOption[] = [
  { label: "0", value: "0" },
  { label: "0.125", value: "0.125rem" },
  { label: "0.25", value: "0.25rem" },
  { label: "0.375", value: "0375rem" },
  { label: "0.45", value: "0.45rem" },
];

export const DEFAULT_COLOR_MODES: SettingsOption[] = [
  { label: "Light", value: "light", icon: LucideSun },
  { label: "Dark", value: "dark", icon: LucideMoon },
  { label: "System", value: "system", icon: LucideMonitor },
];
