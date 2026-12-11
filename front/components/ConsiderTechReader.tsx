import { StyleSheet, Text, View } from "react-native";
import React from "react";

type Props = {};

const ConsiderTechReader = (props: Props) => {
  return (
    <View style={styles.container}>
      <Text>ConsiderTechReader</Text>
    </View>
  );
};

export default ConsiderTechReader;

const styles = StyleSheet.create({
  container: {
    width: "100%"
  }
});
