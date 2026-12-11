import React from "react";
import { StyleSheet, View } from "react-native";
import DraweHeder from "./DraweHeder";

type Props = {};

const DrawerContent = (props: Props) => {
  return (
    <View style={{ flex: 1 }}>
      <DraweHeder />
    </View>
  );
};

export default DrawerContent;

const styles = StyleSheet.create({});
