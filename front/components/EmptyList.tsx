import React from "react";
import {
  Platform,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle
} from "react-native";
import Label from "./Label";

type Props = {
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  cordinatie?: number;
  title?: string;
};

const EmptyList = ({
  style,
  cordinatie = 300,
  textStyle,
  title = "شما ماشینی هنوز ثبت نکرده‌اید"
}: Props) => {
  const renderAnimation = () => {
    const animationSource = require("@/assets/animations/empty.json");

    if (Platform.OS === "web") {
      const { Player } = require("@lottiefiles/react-lottie-player");
      return (
        <Player
          autoplay
          loop
          src={animationSource}
          style={{
            opacity: 0.9,
            width: cordinatie,
            height: cordinatie
          }}
        />
      );
    }
    const LottieView = require("lottie-react-native").default;
    return (
      <LottieView
        source={animationSource}
        autoPlay
        loop
        style={{
          opacity: 0.9,
          width: cordinatie,
          height: cordinatie,
          transform: [{ rotate: "30deg" }]
        }}
      />
    );
  };

  return (
    <View style={[styles.container, style]}>
      {renderAnimation()}
      <Label
        lable={title}
        type="subheader"
        stl={[
          {
            top: -cordinatie / 3.5
          },
          textStyle
        ]}
      />
    </View>
  );
};

export default EmptyList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10
  }
});
