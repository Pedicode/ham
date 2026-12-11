import { operationDoing } from "@/interface/technecian";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { StyleSheet, View } from "react-native";
import ImageGellary from "./ImageGellary";
import Label from "./Label";

type Props = {
  items: operationDoing;
};

const ShowCarwashRecord = ({ items }: Props) => {
  return (
    <View style={styles.container}>
      <Label
        lable={`تاریخ شروع ${convertToPersianDateTime(items.createdAt || "")}`}
        type="button"
      />
      <Label
        lable={`تاریخ پایان ${convertToPersianDateTime(items.afterDate || "")}`}
        type="button"
      />
      <Label lable={`مدت زمان شستشو ${items.duration}`} type="button" />
      <ImageGellary
        height={80}
        width={80}
        images={items.beformedia}
        title="قبل از شستشو"
      />
      <ImageGellary
        height={80}
        width={80}
        images={items.beformedia}
        title="بعد از شستشو"
      />
    </View> //
  );
};

export default ShowCarwashRecord;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 10,
    ...getRTLStyle()
  }
});
