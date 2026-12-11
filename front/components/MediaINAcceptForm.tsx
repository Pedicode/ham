import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Addmedia from "./Addmedia";

type Props = {
  setImageform: React.Dispatch<React.SetStateAction<any[]>>;
  imageform: any[];
};

const MediaINAcceptForm = ({ imageform, setImageform }: Props) => {
  return (
    <View style={styles.container}>
      <Addmedia imageform={imageform} setImageform={setImageform} />
    </View>
  );
};

export default MediaINAcceptForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    top: -30
  }
});
