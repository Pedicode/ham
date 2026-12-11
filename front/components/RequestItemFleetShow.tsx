import { RepairRequestData } from "@/interface/fleet.interface";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { SlideInRight } from "react-native-reanimated";
import Label from "./Label";

import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import { LinearGradient } from "expo-linear-gradient";
import Avatar from "./Avatar";

type Props = {
  item: RepairRequestData;
  index: number;
  backgroundColor: string;
  dateSend?: string;
  action: (item: any) => void;
};
const TouchableOpacityAnim = Animated.createAnimatedComponent(TouchableOpacity);

const RequestItemFleetShow = ({
  item,
  index,
  backgroundColor,
  dateSend,
  action
}: Props) => {
  return (
    <LinearGradient
      style={[styles.container]}
      colors={[Colors.dark.card.color1, Colors.dark.card.color2]}
      start={{ x: 1, y: -1 }}
    >
      <TouchableOpacityAnim
        entering={SlideInRight.delay(index * 100)}
        onPress={() => action(item)}
      >
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Image
            source={{ uri: item.machine.image }}
            style={{ width: 130, height: 130 }}
            resizeMode="contain"
          />
          <Label
            lable={`${item.machineDetails.pelack[3]} | ${item.machineDetails.pelack[2]} ${item.machineDetails.pelack[1]} ${item.machineDetails.pelack[0]}`}
            type="caption"
          />
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Avatar
              index={index}
              item={{
                imageprofile: item.driverDetaile.imageprofile,
                name: item.driverDetaile.name
              }}
              type="row"
              styleContainer={{
                justifyContent: "center",
                alignItems: "center"
              }}
              numberOfLines={1}
              cordinate={40}
              styleLabels={{ justifyContent: "center", alignItems: "center" }}
              styleText={{ justifyContent: "center", alignItems: "center" }}
              style={{ fontSize: 13, justifyContent: "center" }}
            />
          </View>
          {dateSend ? (
            <Label
              lable={dateSend}
              type="subheader"
              stl={{ fontSize: 10, top: -10 }}
            />
          ) : null}
        </View>
      </TouchableOpacityAnim>
    </LinearGradient>
  );
};

export default RequestItemFleetShow;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
    ...getShadowStyle()
    // ...getRTLStyle()
  }
});
