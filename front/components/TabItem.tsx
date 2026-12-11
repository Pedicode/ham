import Colors from "@/constants/Colors";
import { Activiation } from "@/interface/repair_item.interface";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";

const TabItem = (props: any) => {
  return (
    <View style={styles.container}>
      {props.newrequest && props.id.includes(Activiation.UNKNOWN) ? (
        <View style={styles.alarm}>
          <Icon
            name="bell"
            size={32}
            color={Colors.dark.header}
            style={styles.bell}
          />
          <View style={styles.circle}>
            <Label
              lable={props.newrequest}
              type={"caption"}
              stl={{ fontSize: 10 }}
            />
          </View>
        </View>
      ) : null}
      <Label
        lable={props.name}
        type={props.isFocus ? "caption" : "subheader"}
        stl={{ fontSize: 16 }}
      />
    </View>
  );
};

export default TabItem;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5
  },
  alarm: {
    justifyContent: "center",
    alignItems: "center"
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 300,
    backgroundColor: Colors.dark.error,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    right: 25,
    bottom: -3,
    ...getShadowStyle()
  },
  bell: {
    transform: [{ rotate: "30deg" }]
  }
});
