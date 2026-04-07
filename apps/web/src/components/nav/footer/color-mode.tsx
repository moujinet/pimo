import { LucideMonitor, LucideMoon, LucideSun } from "lucide-react";
import { useTheme } from "~/components/theme-provider";
import { NavFooterButton } from "./button";

export function NavFooterColorMode() {
  const { colorMode, setColorMode } = useTheme();

  const toggleColorMode = () => {
    const colorModeValues: Record<string, "light" | "dark" | "system"> = {
      light: "dark",
      dark: "system",
      system: "light",
    };
    setColorMode(colorModeValues[colorMode] || "system");
  };

  // 根据当前状态选择图标
  const renderIcon = () => {
    switch (colorMode) {
      case "light":
        return <LucideSun size={16} />;
      case "dark":
        return <LucideMoon size={16} />;
      default:
        return <LucideMonitor size={16} />;
    }
  };

  return (
    <NavFooterButton onClick={toggleColorMode} title="Toggle Theme">
      <div className="-translate-y-px transition-colors duration-200">{renderIcon()}</div>
    </NavFooterButton>
  );
}
