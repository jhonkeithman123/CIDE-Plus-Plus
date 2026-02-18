import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView,
  Alert,
} from "react-native";
import { useTheme } from "components/theme";
import { useThemeMode } from "components/themeContext";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TutorialScreen() {
  const { themeMode } = useThemeMode();
  const theme = useTheme(themeMode);
  const router = useRouter();

  const openFDroid = () => {
    Linking.openURL("https://f-droid.org/packages/com.termux/");
  };

  const markTermuxInstalled = async () => {
    try {
      await AsyncStorage.setItem("termux_installed", "true");
      Alert.alert(
        "Great!",
        "Tutorial hidden. You can access it anytime from the hamburger menu -> Show Tutorial.",
        [{ text: "Ok", onPress: () => router.back() }],
      );
    } catch (error) {
      console.error("Failed to save tutorial state:", error);
      router.back();
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        Welcome to CIDE++
      </Text>
      <Text style={[styles.subtitle, { color: theme.subtitle }]}>
        A powerful mobile IDE for C/C++ development using Termux
      </Text>

      <View style={styles.stepsContainer}>
        <View style={styles.step}>
          <Text
            style={[styles.stepNumber, { backgroundColor: theme.appBarButton }]}
          >
            1
          </Text>
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: theme.text }]}>
              Install Termux
            </Text>
            <Text style={[styles.stepText, { color: theme.subtitle }]}>
              Download Termux from your preferred app store:
            </Text>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: "#4CAF50" }]}
                onPress={openFDroid}
              >
                <Text style={styles.buttonText}>📦 F-Droid (Recommended)</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.step}>
          <Text
            style={[styles.stepNumber, { backgroundColor: theme.appBarButton }]}
          >
            2
          </Text>
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: theme.text }]}>
              Setup Compiler
            </Text>
            <Text style={[styles.stepText, { color: theme.subtitle }]}>
              Open Termux and run these commands to install the C/C++ compiler:
            </Text>
            <View
              style={[
                styles.codeBlock,
                {
                  backgroundColor: theme.editorBackground,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.code, { color: theme.text }]}>
                pkg update{"\n"}
                pkg install clang
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.step}>
          <Text
            style={[styles.stepNumber, { backgroundColor: theme.appBarButton }]}
          >
            3
          </Text>
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: theme.text }]}>
              Start Coding!
            </Text>
            <Text style={[styles.stepText, { color: theme.subtitle }]}>
              Once Clang is installed, you can start writing and compiling C/C++
              code directly on your mobile device.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[
            styles.primaryButton,
            { backgroundColor: theme.appBarButton },
          ]}
          onPress={markTermuxInstalled}
        >
          <Text style={styles.primaryButtonText}>✅ I've Installed Termux</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, { borderColor: theme.border }]}
          onPress={() => router.back()}
        >
          <Text style={[styles.secondaryButtonText, { color: theme.subtitle }]}>
            Skip for Now
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  stepsContainer: {
    marginBottom: 32,
  },
  step: {
    flexDirection: "row",
    marginBottom: 24,
    alignItems: "flex-start",
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    marginTop: 4,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  stepText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  buttonContainer: {
    gap: 8,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
  codeBlock: {
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
  },
  code: {
    fontFamily: "monospace",
    fontSize: 14,
    lineHeight: 20,
  },
  actionContainer: {
    gap: 12,
  },
  primaryButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  secondaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 15,
  },
});
