import React, { useState } from "react";
import { Text, View, StyleSheet, TextInput } from "react-native";
import { useEditor } from "components/editorContext";
import { useTheme } from "components/theme";
import { useThemeMode } from "components/themeContext";
import type { MessageBox } from "shared-utils";
import { MessageBoxModal } from "components/messageBox";

export default function Index() {
  const { code, setCode } = useEditor();
  const { themeMode } = useThemeMode();
  const theme = useTheme(themeMode);
  const [messageBox, setMessageBox] = useState<MessageBox | null>(null);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.subtitle, { color: theme.subtitle }]}>
        Mobile IDE for C/C++ using Termux
      </Text>
      <View
        style={[
          styles.editorContainer,
          {
            backgroundColor: theme.editorBackground,
            borderColor: theme.border,
          },
        ]}
      >
        <TextInput
          style={[styles.editor, { color: theme.text }]}
          multiline
          value={code}
          onChangeText={setCode}
          placeholder="Type your code here..."
          placeholderTextColor={theme.subtitle}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <MessageBoxModal
          visible={!!messageBox}
          messageBox={messageBox}
          onClose={() => setMessageBox(null)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 8,
  },
  editorContainer: {
    flex: 1,
    width: "100%",
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    padding: 0,
  },
  editor: {
    flex: 1,
    fontSize: 16,
    fontFamily: "monospace",
    padding: 12,
    textAlignVertical: "top",
    width: "100%",
    minHeight: 180,
  },
  appBarButton: {
    color: "#0984e3",
    fontWeight: "bold",
    fontSize: 15,
    marginHorizontal: 8,
  },
});
