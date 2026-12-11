import React, { useState } from "react";
import { StyleSheet, Switch, View } from "react-native";
import Label from "../Label";

type Props = {
  status: boolean;
  id: string;
  label: string;
  doSomething?: (id: string, std: boolean) => void;
};

const Swiper = ({ id, status, label, doSomething }: Props) => {
  const [select, setSelect] = useState(status);

  const toggleSwitch = () => {
    setSelect((previousState) => !previousState);
    doSomething && doSomething(id, !select);
  };
  return (
    <View style={styles.container}>
      <Switch
        trackColor={{
          false: "#767577",
          true: "#0B9883"
        }}
        thumbColor={select ? "#f5dd4b" : "#f4f3f4"}
        ios_backgroundColor="#3e3e3e"
        onValueChange={toggleSwitch}
        value={select}
      />
      <Label lable={label} type="subheader" />
    </View>
  );
};

export default Swiper;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 4
  }
});
