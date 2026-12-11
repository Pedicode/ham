import { convertToPersianDateTime, getTimeRemaining } from "@/util/date";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

type Props = {
  taskHandler: (item: any) => void;
  icon: any;
  item: any;
  onLongPress?: (item: any) => void;
};

const TasktItem = ({ taskHandler, icon, item, onLongPress }: Props) => {
  return (
    <TouchableOpacity
      onPress={() => taskHandler(item)}
      style={styles.item}
      onLongPress={() => (onLongPress ? onLongPress(item) : () => {})}
    >
      <Image source={icon} style={{ width: 64, height: 64 }} />
      <View style={{ width: "96%", paddingHorizontal: 20 }}>
        <Label
          lable={item.task}
          type="caption"
          stl={{
            textAlign: "auto"
          }}
        />
        <Label
          lable={`آخرین نوشته (${
            item.lastMessage.createdAt
              ? convertToPersianDateTime(item.lastMessage.createdAt)
              : null
          })  : ${item.lastMessage.contact} `}
          type="subheader"
          stl={{
            textAlign: "auto"
          }}
        />
        {item.typetask ? (
          <Label
            lable={`نوع وظیفه (${item.typetask})`}
            type="subheader"
            stl={{
              fontSize: 12,
              textAlign: "auto"
            }}
          />
        ) : null}

        {item.dateen ? (
          <Label
            lable={`تاریخ انجام تسک (${item.date})-${
              getTimeRemaining(item.dateen).days
            } روز و ${getTimeRemaining(item.dateen).hours} ساعت و ${
              getTimeRemaining(item.dateen).minutes
            } دقیقه مانده به انجام وظیفه`}
            type="caption"
            stl={{
              fontSize: 12,
              textAlign: "auto"
            }}
          />
        ) : null}
        <Label
          lable={`تاریخ ثبت وظیفه (${convertToPersianDateTime(
            item.createdAt
          )})`}
          type="subheader"
          stl={{
            fontSize: 12,
            textAlign: "auto"
          }}
          style={{ alignSelf: "flex-end" }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default TasktItem;

const styles = StyleSheet.create({
  item: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 1
  }
});
