import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import Label from "./Label";

type Props = {
  children?: React.ReactNode;
  title?: string;
  backHandel?: () => void;
};

const HeaderBack = ({ children, title = "برگشت", backHandel }: Props) => {
  const back = () => {
    router.back();
  };
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.header, { width: width - 20 }]}>
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center"
        }}
        onPress={backHandel ? backHandel : back}
      >
        <MaterialIcons name="keyboard-arrow-left" size={32} />
        <Label lable={title} type="caption" stl={{ fontSize: 16, left: -8 }} />
      </TouchableOpacity>
      {children}
    </View>
  );
};

export default HeaderBack;

const styles = StyleSheet.create({
  header: {
    height: "auto",
    paddingVertical: 10,
    zIndex: 99,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  }
});
