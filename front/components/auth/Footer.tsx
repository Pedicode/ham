import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import React from "react";
import { Image, StyleProp, StyleSheet, ViewStyle } from "react-native";
import Animated, { Easing, FadeInDown } from "react-native-reanimated";
import Label from "../Label";

type Props = {
  animIndex: number;
  stl?: StyleProp<ViewStyle>;
  path?: string;
};

const Footer = ({ animIndex, stl, path }: Props) => {
  const imagePath = path?.includes("reg_deriver")
    ? require("../../assets/images/d_f.png")
    : path?.includes("reg_organization")
    ? require("../../assets/images/o_f.png")
    : path?.includes("reg_repairman") || path?.includes("req_technicians")
    ? require("../../assets/images/r_f.png")
    : require("@/assets/images/ham.png");
  return (
    <Animated.View
      entering={FadeInDown.delay(animIndex).easing(Easing.ease)}
      style={[styles.text_footer, stl]}
    >
      {path ? (
        <Image
          source={imagePath}
          style={{ width: "100%", height: 40 }}
          resizeMode="center"
        />
      ) : null}
      <Label
        type="body"
        lable={TextContain.poems.title}
        stl={{ color: Colors.dark.text_org, textAlign: "center" }}
      />
      <Label type="subheader" lable={TextContain.poems.sub_title} />
    </Animated.View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  text_footer: {
    width: "100%",

    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    textAlign: "center"
  }
});
