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

export const DEFAULT_PRIMARY_COLORS: Color[] = [
  { label: "Teal", color: "oklch(70.4% 0.14 182.503)" },
  { label: "Cyan", color: "oklch(71.5% 0.143 215.221)" },
  { label: "Sky", color: "oklch(68.5% 0.169 237.323)" },
  { label: "Blue", color: "oklch(62.3% 0.214 259.815)" },
  { label: "Indigo", color: "oklch(58.5% 0.233 277.117)" },
  { label: "Violet", color: "oklch(60.6% 0.25 292.717)" },
  { label: "Purple", color: "oklch(62.7% 0.265 303.9)" },
  { label: "Fuchsia", color: "oklch(66.7% 0.295 322.15)" },
  { label: "Pick", color: "oklch(65.6% 0.241 354.308)" },
  { label: "Rose", color: "oklch(64.5% 0.246 16.439)" },
  { label: "Orange", color: "oklch(70.5% 0.213 47.604)" },
  { label: "Amber", color: "oklch(76.9% 0.188 70.08)" },
  { label: "Gold", color: "oklch(88.68% 0.182 95.33)" },
  { label: "Clay", color: "oklch(67.24% 0.131 38.756)" },
];

export const DEFAULT_NEUTRAL_COLORS: Color[] = [
  { label: "Default", color: "oklch(0.6879 0.006 247.907)", value: "" },
  { label: "Zinc", color: "oklch(0.705 0.015 286.067)", value: "theme-zinc" },
  { label: "Neutral", color: "oklch(0.708 0 0)", value: "theme-neutral" },
  { label: "Stone", color: "oklch(0.709 0.01 56.259)", value: "theme-stone" },
  { label: "Taupe", color: "oklch(0.714 0.014 41.2)", value: "theme-taupe" },
  { label: "Mauve", color: "oklch(0.711 0.019 323.02)", value: "theme-mauve" },
  { label: "Mist", color: "oklch(0.723 0.014 214.4)", value: "theme-mist" },
  { label: "Olive", color: "oklch(0.737 0.021 106.9)", value: "theme-olive" },
];

export const DEFAULT_RADIUSES: SettingsOption[] = [
  { label: "0", value: "0" },
  { label: "0.125", value: "0.125rem" },
  { label: "0.25", value: "0.25rem" },
  { label: "0.375", value: "0.375rem" },
  { label: "0.45", value: "0.45rem" },
];

export const DEFAULT_COLOR_MODES: SettingsOption[] = [
  { label: "Light", value: "light", icon: LucideSun },
  { label: "Dark", value: "dark", icon: LucideMoon },
  { label: "System", value: "system", icon: LucideMonitor },
];
