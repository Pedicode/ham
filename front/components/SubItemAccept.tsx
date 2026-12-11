import Colors from "@/constants/Colors";
import { ISubGroup } from "@/interface/request.interface";
import Icon from "@expo/vector-icons/FontAwesome6";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

type Props = {
  items: ISubGroup;
  editItem: (item: ISubGroup) => void;
  deleteItem: (item: ISubGroup) => void;
};

const SubItemAccept = ({ items, editItem, deleteItem }: Props) => {
  return (
    <View style={styles.item}>
      <View style={{ flexDirection: "row" }}>
        <View style={{ width: 32 }}>
          <Icon
            name="screwdriver-wrench"
            size={22}
            color={Colors.dark.icon_input}
          />
        </View>
        <Label lable={items.name} type="subheader" />
      </View>
      <View style={{ flexDirection: "row", gap: 30 }}>
        <TouchableOpacity onPress={() => editItem(items)}>
          <Icon name="pencil" size={22} color={Colors.dark.icon_input} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteItem(items)}>
          <Icon name="trash-can" size={22} color={Colors.dark.disactive} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SubItemAccept;

const styles = StyleSheet.create({
  item: {
    width: "100%",
    paddingVertical: 10,
    paddingRight: 10,
    borderBlockColor: Colors.dark.background,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10
  }
});
