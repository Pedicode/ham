import Colors from "@/constants/Colors";
import { RepairRequestData } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, StyleSheet } from "react-native";
import Animated, { Easing, SlideInRight } from "react-native-reanimated";
import Avatar from "./Avatar";
import Label from "./Label";

type Props = {
  item: RepairRequestData;
  index: number;
  backgroundColor: string;
  dateSend?: string;
};

const DetailsItemMachin = ({
  index,
  item,
  backgroundColor,
  dateSend
}: Props) => {
  return (
    <Animated.View
      entering={SlideInRight.delay(index * 200).easing(Easing.ease)}
      style={[styles.contaner]}
    >
      <LinearGradient
        style={[styles.container]}
        colors={[Colors.dark.card.color1, Colors.dark.card.color2]}
        start={{ x: 1, y: -1 }}
      >
        <Image
          source={{ uri: item?.machine?.image }}
          style={styles.img}
          resizeMode="contain"
        />
        <Label
          lable={`${item?.machineDetails?.pelack[3]} | ${item.machineDetails?.pelack[2]} ${item.machineDetails?.pelack[1]} ${item.machineDetails?.pelack[0]}`}
          type="caption"
        />

        {item.fleetManagerDetails && (
          <Avatar
            numberOfLines={3}
            index={0}
            item={{
              name: `${item?.fleetManagerDetails?.workshop}`,
              imageprofile: item?.fleetManagerDetails?.logo
            }}
            type="row"
            cordinate={30}
            style={{
              maxWidth: 180,
              textAlign: "right",
              fontSize: 12,
              fontFamily: "Shabnam-Bold",
              lineHeight: 15
            }}
            styleLabels={{
              justifyContent: "center",
              alignItems: "center"
            }}
            styleText={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center"
            }}
            styleContainer={{
              justifyContent: "center",
              alignItems: "center"
            }}
          />
        )}
        <Avatar
          index={1}
          item={{
            name: `راننده ${item.driverDetaile.name}`,
            imageprofile: item.driverDetaile.imageprofile
          }}
          type="row"
          cordinate={30}
          numberOfLines={1}
          style={{
            maxWidth: 180,
            textAlign: "left",
            fontSize: 12,
            fontFamily: "Shabnam-Bold",
            lineHeight: 15
          }}
          styleLabels={{
            justifyContent: "center",
            alignItems: "center"
          }}
          styleText={{
            justifyContent: "center",
            alignItems: "center"
          }}
          styleContainer={{
            alignSelf: "flex-start",
            justifyContent: "center",
            alignItems: "center"
          }}
        />

        {dateSend ? (
          <Label
            lable={dateSend}
            type="subheader"
            stl={{ flex: 1, fontSize: 12 }}
          />
        ) : null}
      </LinearGradient>
    </Animated.View>
  );
};

export default DetailsItemMachin;

const styles = StyleSheet.create({
  contaner: {
    // ...getRTLStyle()
  },
  container: {
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
    ...getShadowStyle(),

    ...getRTLStyle(),
    width: "100%"
  },
  img: {
    width: 80,
    height: 50
  }
});
