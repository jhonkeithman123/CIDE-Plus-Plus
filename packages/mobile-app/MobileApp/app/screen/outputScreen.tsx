import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useTheme } from "components/theme";
import { useThemeMode } from "components/themeContext";

export default function OutputScreen() {
  const { output } = useLocalSearchParams<{ output?: string }>();
  const { themeMode } = useThemeMode();
  const theme = useTheme(themeMode);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Output</Text>
      <ScrollView
        style={[styles.outputBox, { backgroundColor: theme.outputBackground }]}
      >
        <Text style={[styles.outputText, { color: theme.outputText }]}>
          {output || "No output."}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  outputBox: {
    flex: 1,
    backgroundColor: "#222",
    borderRadius: 6,
    padding: 12,
  },
  outputText: {
    color: "#dfe6e9",
    fontFamily: "monospace",
    fontSize: 15,
  },
});
