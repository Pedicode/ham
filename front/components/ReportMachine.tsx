import Colors from "@/constants/Colors";
import { calculateWorkDuration, getHourMinute } from "@/ui/dateUtil";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";
import ShowPelack from "./ShowPelack";

type Props = {
  item: any;
};

const ReportMachine = ({ item }: Props) => {
  const date = convertToPersianDateTime(item.timeStart).split(" ");
  return (
    <View style={styles.item}>
      <ShowPelack pelack={item.machineID.pelack} />
      <View style={styles.group}>
        <Label lable="تاریخ ثبت کاربر : " type="caption" />
        <Label lable={`${item.date}`} type="subheader" stl={{ fontSize: 16 }} />
      </View>
      <View style={styles.group}>
        <Label lable="تاریخ ثبت سیستم : " type="caption" />
        <Label
          lable={`${date[1]} ساعت ${date[0]}`}
          type="subheader"
          stl={{ fontSize: 16 }}
        />
      </View>
      <View style={styles.group}>
        <Label lable="کیلومتر : " type="caption" />
        <Label lable={item.kilometer} type="subheader" stl={{ fontSize: 16 }} />
      </View>
      <View style={styles.group}>
        <Label lable="محل کار : " type="caption" />
        <Label lable={item.place} type="subheader" stl={{ fontSize: 16 }} />
      </View>
      <View style={styles.group}>
        <Label lable="نام مدیر /کارفرما : " type="caption" />
        <Label lable={item.director} type="subheader" stl={{ fontSize: 16 }} />
      </View>
      <View style={styles.group}>
        <Label lable="شرح کار: " type="caption" />
        <Label lable={item.disc} type="subheader" stl={{ fontSize: 16 }} />
      </View>
      <View style={styles.group}>
        <Label lable="ساعت شروع: " type="caption" />
        <Label
          lable={getHourMinute(item.timeStart.toString())}
          type="subheader"
          stl={{ fontSize: 16 }}
        />
      </View>
      <View style={styles.group}>
        <Label lable="ساعت پایان: " type="caption" />
        <Label
          lable={getHourMinute(item.timeStart.toString())}
          type="subheader"
          stl={{ fontSize: 16 }}
        />
      </View>
      <View
        style={[
          {
            backgroundColor: Colors.dark.blue_icon,
            padding: 4,
            borderRadius: 10
          },
          styles.group
        ]}
      >
        <Label lable="کل ساعات کارکرد: " type="caption" />
        <Label
          lable={calculateWorkDuration(item.timeStart, item.timeEnd)}
          type="subheader"
          stl={{ fontSize: 16 }}
        />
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

export default ReportMachine;

const styles = StyleSheet.create({
  group: {
    width: "100%",
    flexDirection: "row-reverse"
  },
  item: {
    width: "100%",

    backgroundColor: Colors.dark.text_with,
    paddingHorizontal: 10,
    paddingVertical: 15,
    margin: 5,
    borderRadius: 18,
    ...getShadowStyle()
  }
});
