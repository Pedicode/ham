import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { StyleSheet, View } from "react-native";

type Props = {
  backgroundColor?: string;
};

const Line = ({ backgroundColor }: Props) => {
  return <View style={[styles.line, { backgroundColor: backgroundColor }]} />;
};

export default Line;

const styles = StyleSheet.create({
  line: {
    width: "100%",
    height: 5,
    ...getShadowStyle(),
    marginVertical: 10
  }
});
