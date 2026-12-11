import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import Label from "./Label";
import ListMachineSystem from "./ListMachineSystem";

type Props = {
  typeCar: any;
};

const SelectMachin = ({ typeCar }: Props) => {
  const dispatch = useDispatch();
  const listHandlerMachines = () => {
    dispatch(
      setSelectBox({
        content: <ListMachineSystem />,
        title: "نوع ماشین ماشین",
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  return (
    <View style={{ ...getRTLStyle(), gap: 5 }}>
      <Label lable="*نوع ماشین" type="caption" />

      <TouchableOpacity style={styles.container} onPress={listHandlerMachines}>
        {!typeCar.name ? (
          <Label lable="مدلی انتخا نشده است" type="subheader" />
        ) : (
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              gap: 5
            }}
          >
            <Image
              source={{ uri: typeCar.image }}
              style={{ width: 40, height: 40 }}
              resizeMode="contain"
            />
            <Label
              lable={typeCar.name}
              type="subheader"
              style={{ flex: 1 }}
              numberOfLines={2}
            />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SelectMachin;

const styles = StyleSheet.create({
  container: {
    height: Size.mobile.input.height,
    borderRadius: 8,
    backgroundColor: Colors.dark.input_back,
    ...getShadowStyle(),
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 10,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.dark.bordr_or,
    borderStyle: "dashed"
  }
});
