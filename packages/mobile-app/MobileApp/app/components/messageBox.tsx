import React from "react";
import type { MessageBox } from "shared-utils";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "components/theme";
import { useThemeMode } from "components/themeContext";

export function MessageBoxModal({
  visible,
  messageBox,
  onClose,
}: {
  visible: boolean;
  messageBox: MessageBox | null;
  onClose: () => void;
}) {
  const { themeMode } = useThemeMode();
  const theme = useTheme(themeMode);

  if (!messageBox) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.messageBox,
            { backgroundColor: theme.editorBackground },
          ]}
        >
          <Text style={[styles.title, { color: theme.text }]}>
            {messageBox.title}
          </Text>
          <Text style={[styles.message, { color: theme.subtitle }]}>
            {messageBox.message}
          </Text>
          <TouchableOpacity onPress={onClose} style={styles.button}>
            <Text style={{ color: theme.appBarButton, fontWeight: "bold" }}>
              OK
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "#0008",
    justifyContent: "center",
    alignItems: "center",
  },
  messageBox: {
    minWidth: 260,
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: "center",
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 6,
    backgroundColor: "#eee",
  },
});
