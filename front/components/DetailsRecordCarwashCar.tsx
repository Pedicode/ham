import { IAllResponseCarwashTech } from "@/interface/technecian";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { StyleSheet, View } from "react-native";
import Avatar from "./Avatar";
import GroupBox from "./GroupBox";
import ImageGellary from "./ImageGellary";

type Props = {
  data: IAllResponseCarwashTech;
};

const DetailsRecordCarwashCar = ({ data }: Props) => {
  return (
    <View style={styles.container}>
      <GroupBox lable="متصدی" TextStyle={{ color: "#000" }}>
        <Avatar
          index={0}
          item={{
            imageprofile: data.imageprofile || "",
            name: "کارواش"
          }}
          styleContainer={{ alignItems: "flex-start" }}
          styleText={{ alignItems: "flex-start" }}
          titile={data.nameTech}
          style={{ alignItems: "flex-start" }}
          type="row"
          cordinate={60}
        />
      </GroupBox>

      <ImageGellary
        height={64}
        width={64}
        images={data.operationDoing[0].beformedia}
        title="قبل از شستشو"
        labelleft={convertToPersianDateTime(data.operationDoing[0].createdAt)}
        labelLeftTyp="subheader"
      />
      {/* <Text>{data.carwash?.name}</Text> */}
    </View>
  );
};

export default DetailsRecordCarwashCar;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    width: "100%",
    ...getRTLStyle()
  }
});
