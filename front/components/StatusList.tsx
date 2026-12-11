import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { RepairRequestData } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { statusReader } from "@/ui/statusReader";
import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";

type Props = {
  label: string;
  status: RepairRequestData["lastStatus"];
};

const StatusList = ({ label, status }: Props) => {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Label lable={label} type="caption" />
        <Label
          lable={`تاریخ: ${convertToPersianDateTime(status.createdAt)}`}
          type="subheader"
        />
      </View>
      <Label
        lable={statusReader(status.status)}
        type="subheader"
        stl={{ color: Colors.dark.font_org }}
      />
    </View>
  );
};

export default StatusList;

const styles = StyleSheet.create({
  container: {
    width: Size.mobile.width,
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 8,
    ...getRTLStyle(),
    ...getShadowStyle()
  }
});
