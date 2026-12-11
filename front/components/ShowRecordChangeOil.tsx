import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import Label from "./Label";
import ShowPelack from "./ShowPelack";

type Props = {
  pelack: string[];
  count: number;
  lastDate: string;
};

const ShowRecordChangeOil = ({ pelack, count, lastDate }: Props) => {
  return (
    <View style={styles.container}>
      <View style={{ width: useWindowDimensions().width / 1.6 }}>
        <ShowPelack
          pelack={pelack}
          style={{ top: 0, borderLeftWidth: 0, borderRightWidth: 0 }}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <View style={{ alignItems: "center" }}>
          <Image
            source={require("@/assets/images/ok.png")}
            style={{ width: 32, height: 32 }}
          />
          <Label lable={count} type="subheader" />
        </View>
        <View style={{ alignItems: "center", width: 80 }}>
          <Image
            source={require("@/assets/images/oil-changes.png")}
            style={{ width: 45, height: 45 }}
          />
          <Label
            lable={convertToPersianDateTime(lastDate!)}
            type="subheader"
            stl={{ fontSize: 10, lineHeight: 15, textAlign: "center" }}
          />
        </View>
      </View>
    </View>
  );
};

export default ShowRecordChangeOil;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 70,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between"

    // ...getRTLStyle(),
  }
});
