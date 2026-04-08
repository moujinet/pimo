import { createFileRoute } from "@tanstack/react-router";
import { ColorSwatchPicker } from "~/components/settings/color/color-swatch-picker";
import { SettingsOptions } from "~/components/settings/settings-options";
import { SettingsSection } from "~/components/settings/settings-section";
import { useTheme } from "~/components/theme-provider";
import {
  DEFAULT_COLOR_MODES,
  DEFAULT_NEUTRAL_COLORS,
  DEFAULT_PRIMARY_COLORS,
  DEFAULT_RADIUSES,
} from "~/contracts/defaults";
import { usePageTitle } from "~/hooks/use-page-title";

export const Route = createFileRoute("/settings/general")({
  head: () => ({
    meta: [{ title: usePageTitle("General - Settings") }],
  }),

  component: GeneralSettingsRouteView,
});

function GeneralSettingsRouteView() {
  const {
    primaryColor,
    setPrimaryColor,
    neutralColor,
    setNeutralColor,
    radius,
    setRadius,
    colorMode,
    setColorMode,
  } = useTheme();

  return (
    <div className="flex flex-col gap-6">
      <SettingsSection title="Primary">
        <ColorSwatchPicker
          colors={DEFAULT_PRIMARY_COLORS}
          value={primaryColor}
          onChange={setPrimaryColor}
        />
      </SettingsSection>

      <SettingsSection title="Neutral">
        <ColorSwatchPicker
          colors={DEFAULT_NEUTRAL_COLORS}
          value={neutralColor}
          onChange={setNeutralColor}
        />
      </SettingsSection>

      <SettingsSection title="Radius">
        <SettingsOptions options={DEFAULT_RADIUSES} value={radius} onChange={setRadius} />
      </SettingsSection>

      <SettingsSection title="Color Mode">
        <SettingsOptions
          options={DEFAULT_COLOR_MODES}
          value={colorMode}
          className="grid-cols-3"
          onChange={setColorMode}
        />
      </SettingsSection>
    </div>
  );
}
