import { MachineUser } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Animated, { SlideInRight } from "react-native-reanimated";
import Label from "./Label";

type Props = {
  item: MachineUser;
  index: number;
};
const FleetItemMachineList = ({ item, index }: Props) => {
  return (
    <Animated.View
      entering={SlideInRight.delay(index * 100)}
      style={styles.container}
    >
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Image
          source={{ uri: item.machineID.image }}
          style={{ width: 100, height: 100 }}
          resizeMode="contain"
        />
        <Label
          lable={`${item.pelack[3]} | ${item.pelack[2]} ${item.pelack[1]} ${item.pelack[0]}`}
          type="subheader"
          stl={{ top: -15, fontSize: 10 }}
        />
      </View>
    </Animated.View>
  );
};

export default FleetItemMachineList;

const styles = StyleSheet.create({
  container: {
    ...getRTLStyle()
  }
});
