import { useColorScheme } from "react-native";

export const lightTheme = {
  background: "#fff",
  text: "#222",
  subtitle: "#666",
  editorBackground: "#fff",
  outputBackground: "#222",
  outputText: "#dfe6e9",
  appBarButton: "#0984e3",
  border: "#e0e0e0",
};

export const darkTheme = {
  background: "#181a20",
  text: "#fff",
  subtitle: "#bbb",
  editorBackground: "#23262f",
  outputBackground: "#23262f",
  outputText: "#dfe6e9",
  appBarButton: "#74b9ff",
  border: "#23262f",
};

export function useTheme(mode?: "light" | "dark" | "system") {
  const scheme = useColorScheme();
  const effective = mode === "system" || !mode ? scheme : mode;
  return effective === "dark" ? darkTheme : lightTheme;
}
