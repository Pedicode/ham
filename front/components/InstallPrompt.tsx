import { getShadowStyle } from "@/ui/shadow";
import React, { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, Text } from "react-native";
import Animated, { SlideInDown } from "react-native-reanimated";

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    if (Platform.OS !== "web") return;

    const handler = (e: any) => {
      e.preventDefault(); // جلوگیری از نمایش خودکار
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;

      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  if (!showPrompt || Platform.OS !== "web") return null;

  return (
    <Animated.View
      entering={SlideInDown.duration(500)}
      style={styles.container}
    >
      <Text style={styles.text}>آیا می‌خواهید اپلیکیشن را نصب کنید؟</Text>
      <Pressable style={styles.button} onPress={handleInstall}>
        <Text style={styles.buttonText}>نصب اپلیکیشن</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 200,
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 8,
    ...getShadowStyle(),
    alignItems: "center",
    zIndex: 9999
  },
  text: {
    textAlign: "center",
    marginBottom: 12,
    fontSize: 16,
    fontFamily: "Shabnam"
  },
  button: {
    backgroundColor: "#007aff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Shabnam"
  }
});
