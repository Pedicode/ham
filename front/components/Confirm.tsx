import Colors from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Button from "./Buttom";
import Label from "./Label";

type Props = {
  ConfirmHandler: (id?: string) => void;
  description?: string;
  icon?: any;
};

const Confirm = ({ ConfirmHandler, description, icon }: Props) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          width: "100%",
          flexDirection: "row-reverse",
          paddingHorizontal: 20,
          flexWrap: "wrap"
        }}
      >
        <Image
          source={icon ? icon : require("@/assets/images/confirm.png")}
          style={{ width: 50, height: 50 }}
          resizeMode="contain"
        />
        <Label
          lable={
            description
              ? description
              : "آیا مطمئن هستید که می‌خواهید این مورد را ارسال یا ثبت کنید؟ این عمل قابل بازگشت نیست."
          }
          type="subheader"
          numberOfLines={2}
          style={{ flex: 1 }}
          stl={{ textAlign: "right" }}
        />
      </View>
      <View style={styles.btn}>
        <Button
          title="تایید"
          onPress={ConfirmHandler}
          width={"45%"}
          style={{ backgroundColor: Colors.dark.back_blue }}
        />
        <Button
          title="لغو"
          onPress={() => router.back()}
          width={"45%"}
          style={{ backgroundColor: Colors.dark.error }}
        />
      </View>
    </View>
  );
};

export default Confirm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
