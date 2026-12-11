import { getRTLStyle } from "@/ui/rtl";
import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

type Props = {
  children: React.ReactNode;
  extraStyle?: StyleProp<ViewStyle>;
};

const Container = ({ children, extraStyle }: Props) => {
  return <View style={[styles.container, extraStyle]}>{children}</View>;
};

export default Container;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    ...getRTLStyle()
    // backgroundColor: Colors.dark.background
  }
});
