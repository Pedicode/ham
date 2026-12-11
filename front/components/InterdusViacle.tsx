import Colors from "@/constants/Colors";
import { RepairRequestData } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Avatar from "./Avatar";
import Label from "./Label";

type Props = {
  machineDetails: RepairRequestData["machineDetails"];
  machine: RepairRequestData["machine"];
  driverDetaile:
    | RepairRequestData["driverDetaile"]
    | RepairRequestData["driverDetaile"][];
};
const InterdusViacle = ({ driverDetaile, machine, machineDetails }: Props) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row-reverse",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image
          source={{ uri: machine.image }}
          style={{ width: 60, height: 30 }}
          resizeMode="contain"
        />
        <View style={{ flexDirection: "column", alignItems: "flex-end" }}>
          <Label
            lable={`${machineDetails.pelack[3]} | ${machineDetails.pelack[2]} ${machineDetails.pelack[1]} ${machineDetails.pelack[0]}`}
            type="caption"
          />
          <Label
            lable={`${machine.type} | ${machine.typeMachein} | ${machine.model}  | ${machine.description}`}
            type="subheader"
            stl={{ width: "80%", fontSize: 14 }}
          />
        </View>
      </View>

      <View style={{ width: "100%", paddingHorizontal: 20, ...getRTLStyle() }}>
        {driverDetaile instanceof Array ? (
          <View
            style={{
              margin: 10,
              width: "100%",
              justifyContent: "flex-end",
              backgroundColor: "red",
            }}
          >
            {driverDetaile.map((item, index) => {
              return (
                <Avatar
                  index={0}
                  key={`driver_${index}`}
                  item={item}
                  type="row"
                  cordinate={50}
                  titile="راننده"
                  style={{ lineHeight: 15 }}
                  styleContainer={{ justifyContent: "flex-start" }}
                  styleText={{ alignItems: "flex-start", gap: 10 }}
                />
              );
            })}
          </View>
        ) : (
          <View
            style={{
              margin: 10,
              width: "100%",
              justifyContent: "flex-end",
            }}
          >
            <Avatar
              index={0}
              item={driverDetaile}
              type="row"
              cordinate={30}
              style={{ lineHeight: 15 }}
              styleContainer={{ justifyContent: "flex-start" }}
              styleText={{ alignItems: "flex-start", gap: 10 }}
              titile="راننده"
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default InterdusViacle;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    ...getShadowStyle(),
  },
  row: {
    width: "100%",
    flexDirection: "row",
    flexGrow: 1,
    flexWrap: "wrap",
    flexShrink: 1,
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 10,
  },
  hp: {
    paddingHorizontal: 10,
    marginVertical: 5,
  },
});
