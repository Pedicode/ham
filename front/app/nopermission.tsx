import Button from "@/components/Buttom";
import Label from "@/components/Label";
import { getShadowStyle } from "@/ui/shadow";
import { router } from "expo-router";
import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";

const { width } = Dimensions.get("window");

export default function AccessDeniedScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Label lable={"دسترسی غیرمجاز"} type="header" stl={{ color: "red" }} />
        <Label
          lable={"  متأسفانه شما مجوز دسترسی به این صفحه را ندارید."}
          type="caption"
        />
        <Button
          title={"صفحه لاگین"}
          onPress={() => {
            router.push("/(auth)");
          }}
          style={{ margin: 10 }}
          width={200}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef3f3",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  card: {
    width: width * 0.85,
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 30,
    paddingHorizontal: 25,
    ...getShadowStyle(),
    alignItems: "center"
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ff3b3b",
    marginBottom: 15
  },
  message: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    lineHeight: 26
  }
});
