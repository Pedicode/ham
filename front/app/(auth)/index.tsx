import Container from "@/components/Container";
import InstallPrompt from "@/components/InstallPrompt";
import AuthForm from "@/components/auth/authform";
import { Size } from "@/constants/Size";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ImageBackground,
  Platform,
  StyleSheet,
  useWindowDimensions
} from "react-native";

type Props = {};

const AuthPage = (props: Props) => {
  const { width } = useWindowDimensions();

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
          <AuthForm
            style={{
              width:
                Platform.OS !== "web" ? width - Size.mobile.left_padding : 408,
              bottom: 10,
              left: 0,
              direction: "rtl"
            }}
          />
        </LinearGradient>
      </ImageBackground>
      {Platform.OS === "web" ? <InstallPrompt /> : null}
    </Container>
  );
};

export default AuthPage;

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
