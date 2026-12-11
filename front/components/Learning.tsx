import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Label from "./Label";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import Colors from "@/constants/Colors";
import CornerButton from "./CornerButton";
import { router } from "expo-router";
type Props = {};

const Learning = (props: Props) => {
  const services = () => {
    router.push("/(driver)/driver/servicelearning");
  };
  const mecanical = () => {
    router.push("/(driver)/driver/performanclearning");
  };
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Icon name="crane" size={32} color={Colors.dark.sub_title} />
        <Label
          lable="سرویس و نگهداری بالابر و جرثقیل"
          type="caption"
          stl={{ color: Colors.dark.sub_title }}
        />
      </View>
      <View style={{ flexDirection: "row", gap: 10, marginVertical: 10 }}>
        <CornerButton
          image={require("@/assets/images/oil.png")}
          title={`سرویس ها`}
          onPress={services}
        />
        <CornerButton
          image={require("@/assets/images/per.png")}
          title={`عملکرد`}
          onPress={mecanical}
        />
      </View>
    </View>
  );
};

export default Learning;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: "flex-end"
  },
  row: {
    flexDirection: "row-reverse",
    gap: 5
  }
});
