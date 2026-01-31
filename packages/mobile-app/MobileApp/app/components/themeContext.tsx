import React, { createContext, useContext } from "react";

export type ThemeMode = "light" | "dark" | "system";

export const ThemeContext = createContext<{
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}>({
  themeMode: "system",
  setThemeMode: () => {},
});

export function useThemeMode() {
  return useContext(ThemeContext);
}
