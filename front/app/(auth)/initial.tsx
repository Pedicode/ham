import { getLogginToken } from "@/util/initial";
import * as Updates from "expo-updates";
import React, { useEffect } from "react";
import { Image, Platform, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
type Props = {};

const Initial = (props: Props) => {
  const dispatch = useDispatch();

  useEffect(() => {
    getLogginToken(dispatch);
    Platform.OS !== "web" && Updates.reloadAsync();
  }, []);
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/images/perloading.png")} />
    </View>
  );
};

export default Initial;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});
