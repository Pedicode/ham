import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import React from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle
} from "react-native";

type Props = {
  lable: string | any;
  type: "header" | "subheader" | "body" | "caption" | "button" | "error";
  iconName?: string;
  color?: string;
  stl?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  entering?: any;
  numberOfLines?: number;
};

const fontStyles = {
  header: {
    fontSize: Size.mobile.font.title,
    fontFamily: "Shabnam-Bold",
    lineHeight: Size.mobile.font.title + 8,
    color: Colors.dark.title
  },
  subheader: {
    fontSize: Size.mobile.font.subcaption,
    fontFamily: "Shabnam",
    lineHeight: Size.mobile.font.subcaption + 6,
    color: Colors.dark.sub_title
  },
  body: {
    fontSize: Size.mobile.font.body,
    fontFamily: "Shabnam",
    lineHeight: Size.mobile.font.body + 6,
    color: Colors.dark.title
  },
  caption: {
    fontSize: Size.mobile.font.caption,
    fontFamily: "Shabnam-Bold",
    lineHeight: Size.mobile.font.caption + 4,
    color: Colors.dark.title
  },
  button: {
    fontSize: Size.mobile.font.button,
    fontFamily: "Shabnam",
    lineHeight: Size.mobile.font.button + 4,
    color: Colors.dark.title
  },
  error: {
    fontSize: Size.mobile.font.error,
    fontFamily: "Shabnam",
    lineHeight: Size.mobile.font.error + 4,
    color: Colors.dark.error
  }
};

const Label = ({
  lable,
  type,
  iconName,
  color,
  stl,
  style,
  entering,
  numberOfLines
}: Props) => {
  const font = fontStyles[type];

  return (
    <Text
      numberOfLines={numberOfLines}
      ellipsizeMode="tail"
      style={[
        {
          ...font,
          textAlign: "justify",
          direction: "rtl",
          flexShrink: 1
        },
        stl
      ]}
    >
      {lable}
    </Text>
  );
};

export default Label;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 2,
    paddingHorizontal: 4
  }
});
