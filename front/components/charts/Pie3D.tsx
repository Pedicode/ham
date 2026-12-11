import { getRole } from "@/ui/role";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import Label from "../Label";

type Props = {
  pieData: any[];
};

const Pie3D = ({ pieData }: Props) => {
  const renderDot = (color: string) => {
    return (
      <View
        style={{
          height: 20,
          width: 20,
          borderRadius: 5,
          backgroundColor: color,
          borderWidth: 1
        }}
      />
    );
  };
  const renderLegendComponent = () => {
    return (
      <>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            marginBottom: 10
          }}
        >
          {pieData.length
            ? pieData.map((item, index) => {
                return (
                  <View
                    style={{
                      width: "100%",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                      marginRight: 20
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        width: "100%",

                        alignItems: "center"
                      }}
                    >
                      {renderDot(item.color)}
                      <Label lable={`${getRole(item.role)}`} type="caption" />
                      <Label lable={`${item.value}`} type="caption" />
                    </View>
                  </View>
                );
              })
            : null}
        </View>
      </>
    );
  };

  return (
    <View style={{ flex: 1, flexDirection: "row" }}>
      <PieChart
        data={pieData}
        donut
        showGradient
        isAnimated
        shadow
        showExternalLabels
        sectionAutoFocus
        radius={90}
        innerRadius={60}
        innerCircleColor={"#232B5D"}
        centerLabelComponent={() => {
          return (
            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <Image
                source={require("@/assets/images/user.png")}
                style={{ width: 120, height: 120 }}
              />
            </View>
          );
        }}
      />
      {pieData.length ? renderLegendComponent() : null}
    </View>
  );
};

export default Pie3D;

const styles = StyleSheet.create({});
