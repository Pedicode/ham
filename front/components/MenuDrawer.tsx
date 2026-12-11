import Colors from "@/constants/Colors";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

type Props = {
  label: string;
  icon: any;
  pressHandler: () => void;
};

const MenuDrawer = ({ label, icon, pressHandler }: Props) => {
  return (
    <TouchableOpacity style={styles.container} onPress={pressHandler}>
      <View style={{ ...getRTLStyle(), flexDirection: "row" }}>
        <Icon name={icon} size={24} color={Colors.dark.icon_input} />

        <Label lable={label} type="subheader" stl={{ fontSize: 16 }} />
      </View>
    </TouchableOpacity>
  );
};

export default MenuDrawer;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: "flex-start"
  }
});
