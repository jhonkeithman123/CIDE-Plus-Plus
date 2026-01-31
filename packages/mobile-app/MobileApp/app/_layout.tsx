import { Stack, useRouter, useSegments } from "expo-router";
import React, { useState, useCallback } from "react";
import { EditorContext } from "components/editorContext";
import { HamburgerMenu, MenuModal } from "components/hamburgerMenu";
import { ThemeContext } from "components/themeContext";
import { useTheme } from "components/theme";

export default function RootLayout() {
  const [code, setCode] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);
  const [themeMode, setThemeMode] = useState<"light" | "dark" | "system">(
    "system",
  );
  const router = useRouter();
  const theme = useTheme(themeMode);
  const segments = useSegments() as string[];
  const isOutputScreen =
    segments.includes("screen") && segments.includes("outputScreen");

  // Handlers
  const onOpen = useCallback(() => {}, []);
  const onSave = useCallback(() => {}, []);
  const onCompile = useCallback(() => {}, []);
  const onRun = useCallback(() => {
    if (!isOutputScreen) {
      router.push({
        pathname: "/screen/outputScreen",
        params: { output: code },
      });
    }
  }, [router, code, isOutputScreen]);
  const onThemeSwitch = useCallback(() => {
    setThemeMode((prev) =>
      prev === "light" ? "dark" : prev === "dark" ? "system" : "light",
    );
    setMenuVisible(false);
  }, []);

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode }}>
      <EditorContext.Provider
        value={{ code, setCode, onOpen, onSave, onCompile, onRun }}
      >
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              title: "CIDE++",
              headerStyle: { backgroundColor: theme.editorBackground },
              headerTintColor: theme.text,
              headerTitleStyle: { color: theme.text },
              headerRight: () => (
                <HamburgerMenu onPress={() => setMenuVisible(true)} />
              ),
            }}
          />
        </Stack>
        <MenuModal
          visible={menuVisible}
          onClose={() => setMenuVisible(false)}
          onOpen={onOpen}
          onSave={onSave}
          onCompile={onCompile}
          onRun={onRun}
          themeLabel={`Switch Theme (${themeMode})`}
          onThemeSwitch={onThemeSwitch}
          themeMode={themeMode}
        />
      </EditorContext.Provider>
    </ThemeContext.Provider>
  );
}
