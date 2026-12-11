import Colors from "@/constants/Colors";
import { IService } from "@/interface/technecian";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";

type Props = {
  services: IService[];
};

const ItemAlertChangeOil = ({ services }: Props) => {
  return (
    <LinearGradient
      colors={[Colors.dark.machine_back_own, Colors.dark.header]}
      style={styles.linear}
      end={{ x: 1, y: 0 }}
    >
      {services.map((item, index) => {
        return (
          <View style={{ width: "100%" }} key={item._id}>
            <View style={styles.row}>
              <Label
                lable={item.service}
                type="header"
                stl={{ color: "#000" }}
              />
              <Label
                lable={item.deline}
                type="subheader"
                stl={{ color: "#000" }}
              />
            </View>
            <View style={styles.row}>
              <Label
                lable={item.nameGoods}
                type="subheader"
                stl={{ color: "#000", fontSize: 16 }}
              />
              <View style={{ justifyContent: "center", alignItems: "center" }}>
                <Label
                  lable={item.needChange}
                  type="header"
                  stl={{ color: "#000" }}
                />
                <Label
                  lable={"زمان تعویض"}
                  type="subheader"
                  stl={{ color: "#000", top: -10 }}
                />
              </View>
            </View>
            <Label
              lable={convertToPersianDateTime(item.createdAt)}
              type="subheader"
              stl={{
                color: "#000",
                position: "absolute",
                bottom: -15,
                left: -10
              }}
            />
          </View>
        );
      })}
    </LinearGradient>
  );
};

export default ItemAlertChangeOil;

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,

    flexDirection: "row",
    overflow: "visible",
    marginVertical: 5
  },
  linear: {
    borderRadius: 12,
    margin: 1,
    paddingHorizontal: 22,
    paddingVertical: 16,
    ...getRTLStyle(),
    ...getShadowStyle(),
    flexDirection: "row"
  },
  row: {
    width: "100%",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center"
  }
});
