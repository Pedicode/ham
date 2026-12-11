import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Label from "./Label";

type Props = {};

const Loader = (props: Props) => {
  return (
    <View style={styles.loader}>
      <Label
        lable={`درحال بارگزاری \n لطفا شکیبا باشید`}
        type="caption"
        stl={{ textAlign: "center" }}
      />
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  loader: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center"
  }
});
