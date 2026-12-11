import React from "react";
import { StyleSheet, View } from "react-native";

import CornerButton from "@/components/CornerButton";
import GroupBox from "@/components/GroupBox";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import { useDispatch } from "react-redux";

type Props = {};

const Setting = (props: Props) => {
  const dispatch = useDispatch();
  const services = () => {
    router.push("/superviser/machine");
  };
  const mecanical = () => {
    router.push("/superviser/changeType");
  };
  const RepairType = () => {
    router.push("/superviser/repairType");
  };
  const learnServices = () => {
    router.push("/superviser/learnServices");
  };
  const learnPerformance = () => {
    router.push("/superviser/learnPerformance");
  };
  return (
    <View style={styles.container}>
      <View>
        <GroupBox lable="تنظیمات سیستمی">
          <GroupBox lable="آموزش" TextStyle={{ fontSize: 10 }}>
            <View style={styles.row}>
              <CornerButton
                image={require("@/assets/images/oil.png")}
                title={`سرویس ها`}
                onPress={learnServices}
              />
              <CornerButton
                image={require("@/assets/images/per.png")}
                title={`عملکرد`}
                onPress={learnPerformance}
              />
            </View>
          </GroupBox>
          <GroupBox lable="تنظیمات مربوط به ماشین" TextStyle={{ fontSize: 10 }}>
            <View style={styles.row}>
              <CornerButton
                image={require("@/assets/images/new_car.png")}
                title={`ماشین`}
                onPress={services}
              />
              <CornerButton
                image={require("@/assets/images/oil-change.png")}
                title={`سرویس تعویض`}
                onPress={mecanical}
              />
              <CornerButton
                image={require("@/assets/images/req_repair.png")}
                title={`عناوین تعمیر`}
                onPress={RepairType}
              />
            </View>
          </GroupBox>
        </GroupBox>
      </View>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 50,
    paddingHorizontal: 10,
    ...getRTLStyle()
  },
  row: {
    flexDirection: "row",
    gap: 10
  }
});
