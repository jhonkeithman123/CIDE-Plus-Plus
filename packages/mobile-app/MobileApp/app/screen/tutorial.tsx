import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView,
} from "react-native";
import { useTheme } from "components/theme";
import { useThemeMode } from "components/themeContext";

export default function TutorialScreen() {
  const { themeMode } = useThemeMode();
  const theme = useTheme(themeMode);

  const openFDroid = () => {
    Linking.openURL("https://f-droid.org/packages/com.termux/");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        Install Termux to Use CIDE++
      </Text>
      <Text style={[styles.subtitle, { color: theme.subtitle }]}>
        Termux is required to compile and run C/C++ code on your device.
      </Text>

      <View style={styles.stepsContainer}>
        <Text style={[styles.stepTitle, { color: theme.text }]}>
          Step 1: Download Termux
        </Text>
        <Text style={[styles.stepText, { color: theme.subtitle }]}>
          Choose your preferred app store:
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.appBarButton }]}
          onPress={openFDroid}
        >
          <Text style={styles.buttonText}>Download from F-Droid</Text>
        </TouchableOpacity>

        <Text style={[styles.stepTitle, { color: theme.text }]}>
          Step 2: Install and Open Termux
        </Text>
        <Text style={[styles.stepText, { color: theme.subtitle }]}>
          After installation, open Termux and run the following commands to
          install Clang (C/C++ compiler):
        </Text>
        <Text style={[styles.code, { color: theme.text }]}>
          pkg update{"\n"}
          pkg install clang
        </Text>

        <Text style={[styles.stepTitle, { color: theme.text }]}>
          Step 3: Restart CIDE++
        </Text>
        <Text style={[styles.stepText, { color: theme.subtitle }]}>
          Close and reopen the CIDE++ app. It will automatically detect Termux
          and allow you to start coding!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
  },
  stepsContainer: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  stepText: {
    fontSize: 14,
    marginBottom: 8,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  code: {
    fontFamily: "monospace",
    fontSize: 14,
    backgroundColor: "#f0f0f0",
    padding: 8,
    borderRadius: 4,
    marginVertical: 8,
  },
});
