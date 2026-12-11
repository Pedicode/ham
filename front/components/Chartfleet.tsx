import { Size } from "@/constants/Size";
import { useGetAmarQuery } from "@/services/fleetApi";
import React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import PieChartView from "./charts/PieChartView";
import Label from "./Label";

type Props = {};

const descript = [
  { text: "ماشین", color: "#BB00B8" },
  { text: "راننده", color: "#6D00F1" }
];
const Chartfleet = (props: Props) => {
  const { data } = useGetAmarQuery(undefined, {
    pollingInterval: 5000
  });
  const valuChartPie = [
    { value: data?.machines, color: "#BB00B8" },
    { value: data?.drivers, color: "#6D00F1" }
  ];
  const width = useWindowDimensions().width;

  return (
    <View
      style={[
        styles.container,
        {
          minWidth: Size.mobile.width
        }
      ]}
    >
      <View>
        {data?.drivers ? (
          <PieChartView
            data={valuChartPie}
            descript={descript}
            radius={Size.mobile.width * 0.2}
          />
        ) : (
          <View
            style={{
              width: "100%",
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
              opacity: 0.5
            }}
          >
            <Image
              source={require("@/assets/images/chart.png")}
              style={{ width: 150, height: 150 }}
            />
          </View>
        )}
      </View>
      {data && (
        <View style={{ width: "50%", gap: 10, justifyContent: "center" }}>
          <View style={styles.group}>
            <Label lable={data.request_to_fleet.toString()} type="caption" />
            <Label lable="درخواست تعمیر" type="caption" />
          </View>
          <View style={styles.group}>
            <Label lable={data.repairing.toString()} type="caption" />
            <Label lable="درحال تعمیر" type="caption" />
          </View>
          <View style={styles.group}>
            <Label lable={data.delivery.toString()} type="caption" />
            <Label lable="آماده تحویل" type="caption" />
          </View>
          <View style={styles.group}>
            <Label lable={data.delivered.toString()} type="caption" />
            <Label lable="تعمیر شده" type="caption" />
          </View>
        </View>
      )}
    </View>
  );
};

export default Chartfleet;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: 250,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginVertical: 20
  },
  group: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
});
