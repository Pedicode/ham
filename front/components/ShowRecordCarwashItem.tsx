import { operationDoing } from "@/interface/technecian";
import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import Label from "./Label";
import ShowPelack from "./ShowPelack";

type Props = {
  pelack: string[];
  count: string;
  item: operationDoing[];
};

const ShowRecordCarwashItem = ({ pelack, count, item }: Props) => {
  const latestOperation = item.reduce((latest, current) => {
    if (!current.afterDate) return latest;
    return new Date(current.afterDate) > new Date(latest.afterDate!)
      ? current
      : latest;
  }, item[0] || null);
  return (
    <View style={styles.container}>
      <View style={{ width: useWindowDimensions().width / 1.6 }}>
        <ShowPelack
          pelack={pelack}
          style={{ top: 0, borderLeftWidth: 0, borderRightWidth: 0 }}
        />
      </View>
      <View style={{ flexDirection: "row" }}>
        <View style={{ alignItems: "center" }}>
          <Image
            source={require("@/assets/images/clean.png")}
            style={{ width: 32, height: 32 }}
          />
          <Label lable={count} type="subheader" />
        </View>
        <View style={{ alignItems: "center", width: 80 }}>
          <Image
            source={require("@/assets/images/last-minute.png")}
            style={{ width: 32, height: 32 }}
          />
          <Label
            lable={convertToPersianDateTime(latestOperation.afterDate!)}
            type="subheader"
            stl={{ fontSize: 10, lineHeight: 15, textAlign: "center" }}
          />
        </View>
      </View>
    </View>
  );
};

export default ShowRecordCarwashItem;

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
