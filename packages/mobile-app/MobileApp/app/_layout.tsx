import { Stack, useRouter, useSegments } from "expo-router";
import React, { useState, useCallback, useEffect } from "react";
import { EditorContext } from "components/editorContext";
import { HamburgerMenu, MenuModal } from "components/hamburgerMenu";
import { ThemeContext, type ThemeMode } from "components/themeContext";
import { useTheme } from "components/theme";
import {
  MessageBoxProvider,
  useMessageBox,
} from "./components/messageBoxContrext";
import { Linking } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RootLayout() {
  const [code, setCode] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);
  const [themeMode, setThemeMode] = useState<"light" | "dark" | "system">(
    "system",
  );
  const router = useRouter();

  useEffect(() => {
    const checkTutorialStatus = async () => {
      try {
        const termuxInstalled = await AsyncStorage.getItem("termux_installed");
        const canOpen = await Linking.canOpenURL("termux://");

        if (!termuxInstalled && !canOpen) {
          router.push("/screen/tutorial");
        }
      } catch (e) {
        console.error("Failed to check tutorial status:", e);
        // Fallback to checking Termux URL
        Linking.canOpenURL("termux://")
          .then((canOpen) => {
            if (!canOpen) {
              router.push("/screen/tutorial");
            }
          })
          .catch(() => {
            router.push("/screen/tutorial");
          });
      }
    };

    checkTutorialStatus();
  }, [router]);

  return (
    <MessageBoxProvider>
      <ThemeContext.Provider value={{ themeMode, setThemeMode }}>
        <RootLayoutInner
          menuVisible={menuVisible}
          setMenuVisible={setMenuVisible}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
          code={code}
          setCode={setCode}
        />
      </ThemeContext.Provider>
    </MessageBoxProvider>
  );
}

function RootLayoutInner({
  menuVisible,
  setMenuVisible,
  themeMode,
  setThemeMode,
  code,
  setCode,
}: {
  menuVisible: boolean;
  setMenuVisible: React.Dispatch<React.SetStateAction<boolean>>;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  code: string;
  setCode: (code: string) => void;
}) {
  const theme = useTheme(themeMode);
  const router = useRouter();
  const segments = useSegments() as string[];
  const isOutputScreen =
    segments.includes("screen") && segments.includes("outputScreen");

  const { showMessageBox } = useMessageBox();

  const onOpen = useCallback(() => {
    const actionPerformed = true;
    if (actionPerformed) {
      showMessageBox({
        type: "info",
        title: "Open not implemented yet",
        message:
          "The open file feature is not implemented yet. Please stay tuned",
      });
    }
    return actionPerformed;
  }, [showMessageBox]);

  const onSave = useCallback(() => {
    const actionPerformed = true;
    if (actionPerformed) {
      showMessageBox({
        type: "info",
        title: "Save not yet implemented",
        message: "Saving feature is not yet implemented.",
      });
    }
    return actionPerformed;
  }, [showMessageBox]);

  const onCompile = useCallback(() => {
    const actionPerformed = true;
    if (actionPerformed) {
      showMessageBox({
        type: "info",
        title: "Compile not yet implemented",
        message: "Compile feature is not yet implemented.",
      });
    }
    return actionPerformed;
  }, [showMessageBox]);

  const onRun = useCallback(() => {
    if (!isOutputScreen) {
      router.push({
        pathname: "/screen/outputScreen",
        params: { output: code },
      });
      return true;
    }
    return false;
  }, [router, code, isOutputScreen]);

  const onThemeSwitch = useCallback(() => {
    setThemeMode(
      themeMode === "light"
        ? "dark"
        : themeMode === "dark"
          ? "system"
          : "light",
    );
    setMenuVisible(false);
  }, [themeMode, setThemeMode, setMenuVisible]);

  const onShowTutorial = useCallback(() => {
    router.push("/screen/tutorial");
    setMenuVisible(false);
  }, [router, setMenuVisible]);

  return (
    <EditorContext.Provider
      value={{
        code,
        setCode,
        onOpen,
        onSave,
        onCompile,
        onRun,
      }}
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
              <HamburgerMenu onPress={() => setMenuVisible((prev) => !prev)} />
            ),
          }}
        />
      </Stack>
      <MenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        themeLabel={`Switch Theme (${themeMode})`}
        onThemeSwitch={onThemeSwitch}
        onShowTutorial={onShowTutorial}
        themeMode={themeMode}
        onOpen={() => {
          if (onOpen()) setMenuVisible(false);
        }}
        onSave={() => {
          if (onSave()) setMenuVisible(false);
        }}
        onCompile={() => {
          if (onCompile()) setMenuVisible(false);
        }}
        onRun={() => {
          if (onRun()) setMenuVisible(false);
        }}
      />
    </EditorContext.Provider>
  );
}
