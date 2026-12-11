import Colors from "@/constants/Colors";
import { IServices } from "@/interface/technecian";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";

type Props = {
  item: IServices;
};

const ServiceShow = ({ item }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.row_heder}>
        <Label lable={item.service} type="caption" />
        <Label lable={item.nameGoods} type="subheader" />
      </View>
      <View style={{ flexDirection: "row-reverse", gap: 30 }}>
        <View style={styles.row}>
          <Icon name="bus-clock" size={32} color={Colors.dark.blue_icon} />

          <Label lable={item.deline} type="subheader" />
        </View>
        <View style={styles.row}>
          <Icon
            name="car-cruise-control"
            size={32}
            color={Colors.dark.bordr_or}
          />
          <Label lable={item.needChange} type="subheader" />
        </View>
      </View>
    </View>
  );
};

export default ServiceShow;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 70,
    flexDirection: "row",
    justifyContent: "space-between",
    ...getShadowStyle(),
    ...getRTLStyle()
  },
  row: {
    justifyContent: "center",
    alignItems: "center"
  },
  row_heder: {
    justifyContent: "center"
  }
});
