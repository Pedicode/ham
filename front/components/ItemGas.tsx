import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Label from "./Label";
import ShowPelack from "./ShowPelack";

type Props = {
  item: any;
};

const ItemGas = ({ item }: Props) => {
  const date = convertToPersianDateTime(item.createdAt).split(" ");
  return (
    <View style={styles.item}>
      <Image
        source={require("@/assets/images/gas.png")}
        style={{ width: 100, height: 100 }}
      />
      <View>
        <ShowPelack pelack={item.machineID.pelack} style={{ right: -100 }} />
        <View
          style={{
            backgroundColor: Colors.dark.blue_icon,
            padding: 4,
            borderRadius: 18
          }}
        >
          <View style={styles.group}>
            <Label lable="تاریخ ثبت سوخت توسط راننده : " type="caption" />
            <Label
              lable={`${item.date} ساعت ${item.time}`}
              type="subheader"
              stl={{ fontSize: 16 }}
            />
          </View>
          <View style={styles.group}>
            <Label lable="زمان ثبت سیستم : " type="caption" />
            <Label
              lable={`${date[0]} ساعت ${date[1]}`}
              type="subheader"
              stl={{ fontSize: 16 }}
            />
          </View>
        </View>
        <View style={styles.group}>
          <Label lable="مقدار : " type="caption" />
          <Label
            lable={`${item.gasamount} لیتر`}
            type="subheader"
            stl={{ fontSize: 16 }}
          />
        </View>
        <View style={styles.group}>
          <Label lable="کیلومتر : " type="caption" />
          <Label
            lable={item.kilometer}
            type="subheader"
            stl={{ fontSize: 16 }}
          />
        </View>

        <View style={styles.group}>
          <Label lable="نام جایگاه : " type="caption" />
          <Label
            lable={item.namegasstation}
            type="subheader"
            stl={{ fontSize: 16 }}
          />
        </View>
      </View>
      {item.disc ? (
        <View style={styles.group}>
          <Label lable="توضیحات : " type="caption" />
          <Label lable={item.disc} type="subheader" stl={{ fontSize: 16 }} />
        </View>
      ) : null}
    </View>
  );
};

export default ItemGas;

const styles = StyleSheet.create({
  group: {
    width: "100%",
    flexDirection: "row-reverse"
  },
  item: {
    width: "100%",
    flexDirection: "row-reverse",
    alignItems: "flex-end",
    backgroundColor: Colors.dark.text_with,
    paddingHorizontal: 10,
    paddingVertical: 15,
    margin: 5,
    borderRadius: 8,
    ...getShadowStyle()
  }
});
