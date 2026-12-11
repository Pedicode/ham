import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

type Props = {
  title: string;
  addHandle?: () => void;
  disable?: boolean;
};

const HeaderRepairItem = ({ title, addHandle, disable = false }: Props) => {
  return (
    <View style={styles.container}>
      <Label lable={title} type="header" />
      {disable ? null : (
        <TouchableOpacity onPress={addHandle} disabled={disable}>
          <Image
            source={require("@/assets/images/add.png")}
            style={{ width: 40, height: 40 }}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default HeaderRepairItem;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",

    borderColor: "#00FFB7",
    borderWidth: 0.3,
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: Colors.dark.card.color1,
    marginVertical: 5,
    borderRadius: 8,
    ...getShadowStyle()
  }
});
