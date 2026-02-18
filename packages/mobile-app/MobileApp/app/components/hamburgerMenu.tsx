import {
  TouchableOpacity,
  Text,
  View,
  Pressable,
  Modal,
  StyleSheet,
} from "react-native";
import { useTheme } from "components/theme";
import { useThemeMode, type ThemeMode } from "components/themeContext";

export function HamburgerMenu({ onPress }: { onPress: () => void }) {
  const { themeMode } = useThemeMode();
  const theme = useTheme(themeMode);

  return (
    <TouchableOpacity onPress={onPress} style={{ paddingHorizontal: 12 }}>
      <Text style={{ fontSize: 28, color: theme.appBarButton }}>☰</Text>
    </TouchableOpacity>
  );
}

export function MenuModal({
  visible,
  onClose,
  onOpen,
  onSave,
  onCompile,
  onRun,
  runDisabled,
  themeLabel,
  onThemeSwitch,
  onShowTutorial,
  themeMode,
}: {
  visible: boolean;
  onClose: () => void;
  onOpen: () => void;
  onSave: () => void;
  onCompile: () => void;
  onRun: () => void;
  runDisabled?: boolean;
  themeLabel: string;
  onThemeSwitch: () => void;
  onShowTutorial: () => void;
  themeMode: ThemeMode;
}) {
  const theme = useTheme(themeMode);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <View
          style={[styles.menu, { backgroundColor: theme.editorBackground }]}
        >
          <MenuItem label="Open" onPress={onOpen} />
          <MenuItem label="Save" onPress={onSave} />
          <MenuItem label="Compile" onPress={onCompile} />
          <MenuItem label="Run" onPress={onRun} disabled={runDisabled} />
          <MenuItem label={themeLabel} onPress={onThemeSwitch} />
          <MenuItem label="Show Tutorial" onPress={onShowTutorial} />
        </View>
      </Pressable>
    </Modal>
  );
}

function MenuItem({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { themeMode } = useThemeMode();
  const theme = useTheme(themeMode);

  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      style={[styles.menuItem, disabled && { opacity: 0.5 }]}
    >
      <Text style={{ color: theme.text, fontSize: 18 }}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "#0008",
    justifyContent: "flex-end",
  },
  menu: {
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    minHeight: 220,
  },
  menuItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
});
