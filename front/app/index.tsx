import { useSigninHandler } from "@/hooks/useSignin";
import React from "react";
import { Image, StyleSheet, View } from "react-native";

const SplashPage = () => {
  useSigninHandler();
  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/perloading.png")} />
    </View>
  );
};

export default SplashPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});
