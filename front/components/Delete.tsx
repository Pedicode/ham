import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Button from "./Buttom";
import Label from "./Label";

type Props = {
  deleteHandler: () => void;
};

const Delete = ({ deleteHandler }: Props) => {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row-reverse", paddingHorizontal: 20 }}>
        <Image
          source={require("@/assets/images/delete.png")}
          style={{ width: 40, height: 40 }}
        />
        <Label
          lable="آیا مطمئن هستید که می‌خواهید این مورد را حذف کنید؟ این عمل قابل بازگشت نیست."
          type="subheader"
          style={{ flex: 1 }}
          stl={{ width: "90%", right: 20 }}
        />
      </View>
      <View style={styles.btn}>
        <Button
          title="حدف"
          onPress={deleteHandler}
          width={"45%"}
          style={{ backgroundColor: "#800000" }}
        />
        <Button title="لغو" onPress={() => router.back()} width={"45%"} />
      </View>
    </View>
  );
};

export default Delete;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    top: -10
  },
  btn: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 20
  }
});
