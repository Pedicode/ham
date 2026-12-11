import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";

type Props = {
  children: React.ReactNode;
  label: string;

  icon: any;
  panelSize?: number;
};

const Panel = ({
  children,
  icon,
  label,
  panelSize = Size.mobile.Panel
}: Props) => {
  return (
    <View style={[styles.container, { width: panelSize }]}>
      <View style={{ flexDirection: "row", ...getRTLStyle() }}>
        <Icon name={icon} size={20} color="#FF00E6" />
        <Label
          stl={{ fontSize: 16, marginBottom: 10 }}
          lable={label}
          type="caption"
        />
      </View>

      {children}
    </View>
  );
};

export default Panel;

const styles = StyleSheet.create({
  container: {
    width: Size.mobile.Panel,
    backgroundColor: Colors.dark.panel,
    paddingHorizontal: 10,
    borderRadius: 8,
    overflow: "hidden",
    paddingVertical: 10,
    ...getShadowStyle()
  }
});
