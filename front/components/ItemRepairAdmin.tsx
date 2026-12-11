import Colors from "@/constants/Colors";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

type Props = {
  item: {
    _id: string;
    name: string;
    subType: string[];
  };
  onpress: (item: any) => void;
  dleteHandler: (id: string) => void;
};

const ItemRepairAdmin = ({ item, onpress, dleteHandler }: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => onpress(item)}
        style={styles.btn}
        onLongPress={() => dleteHandler(item._id)}
      >
        <Label lable={item.name} type="caption" />
        <Icon name="car-cog" size={22} color={Colors.dark.icon_input} />
      </TouchableOpacity>
    </View>
  );
};

export default ItemRepairAdmin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    ...getRTLStyle()
  },
  btn: {
    flexDirection: "row-reverse",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingVertical: 5
  }
});
