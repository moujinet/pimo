import { ThemeProvider as ThemeProviderPrimitive } from "next-themes";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Toaster } from "~/components/ui/sonner";
import { TooltipProvider } from "~/components/ui/tooltip";

type ColorMode = "light" | "dark" | "system";

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultColorMode?: ColorMode;
}

interface ThemeProviderStateValue {
  colorMode: ColorMode;
  primaryColor: string;
  neutralColor: string;
  radius: string;
}

interface ThemeProviderState extends ThemeProviderStateValue {
  setColorMode: (colorMode: ColorMode) => void;
  setPrimaryColor: (primaryColor: string) => void;
  setNeutralColor: (neutralColor: string) => void;
  setRadius: (radius: string) => void;
}

const defaultStateValue: ThemeProviderStateValue = {
  colorMode: "system",
  primaryColor: "oklch(0.7221 0.106 177.844)",
  neutralColor: "",
  radius: "0.45rem",
};

const initialState: ThemeProviderState = {
  ...defaultStateValue,
  setColorMode: () => null,
  setPrimaryColor: () => null,
  setNeutralColor: () => null,
  setRadius: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultColorMode = "system",
  ...props
}: ThemeProviderProps) {
  const storageKey = "pimo-theme";

  const [state, setState] = useState<ThemeProviderStateValue>(() => {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : { ...defaultStateValue, colorMode: defaultColorMode };
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const rootClassList = [...root.classList];

    // Color mode
    root.classList.remove("light", "dark");
    if (state.colorMode === "system") {
      const systemColorMode = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      root.classList.add(systemColorMode);
    } else {
      root.classList.add(state.colorMode);
    }

    // Primary color
    root.style.setProperty("--custom-primary", state.primaryColor);

    // Neutral color
    const neutralTheme = rootClassList.find((c) => c.startsWith("theme-"));
    if (neutralTheme) root.classList.toggle(neutralTheme);
    if (state.neutralColor !== "") root.classList.add(state.neutralColor);

    // Radius
    root.style.setProperty("--custom-radius", state.radius);
  }, [state]);

  const updateState = (update: ThemeProviderStateValue) => {
    localStorage.setItem(storageKey, JSON.stringify(update));
    setState(update);
  };

  const value: ThemeProviderState = useMemo(
    () => ({
      ...state,
      setColorMode: (colorMode: ColorMode) => {
        updateState({ ...state, colorMode });
      },
      setPrimaryColor: (primaryColor: string) => {
        updateState({ ...state, primaryColor });
      },
      setNeutralColor: (neutralColor: string) => {
        updateState({ ...state, neutralColor });
      },
      setRadius: (radius: string) => {
        updateState({ ...state, radius });
      },
    }),
    [state],
  );

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      <ThemeProviderPrimitive attribute="class">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </ThemeProviderPrimitive>
    </ThemeProviderContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeProviderContext);

  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider");

  return context;
}
