import WaingToAccept from "@/components/auth/WaingToAccept";
import Container from "@/components/Container";
import InstallPrompt from "@/components/InstallPrompt";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ImageBackground, Platform, StyleSheet } from "react-native";

type Props = {};

const Account = (props: Props) => {
  return (
    <Container>
      <ImageBackground
        source={require("../../assets/images/back.jpg")}
        resizeMode="cover"
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <LinearGradient
          colors={
            ["rgba(0,6,0,0.8)", "transparent", "rgba(0,0,0,0.8)"] // Background Linear Gradient
          }
          style={styles.background}
        >
          <WaingToAccept />
        </LinearGradient>
      </ImageBackground>
      {Platform.OS === "web" ? <InstallPrompt /> : null}
    </Container>
  );
};

export default Account;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  background: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center"
  }
});
