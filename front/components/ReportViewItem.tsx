import Colors from "@/constants/Colors";
import { GroupedContactByDate } from "@/interface/employe.i";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";

type Props = {
  items: GroupedContactByDate;
};

const ReportViewItem = ({ items }: Props) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          width: "100%",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Label
          lable={convertToPersianDateTime(items.date).split(" ")[0]}
          type="caption"
          stl={{
            fontSize: 13,
            backgroundColor: Colors.dark.text_with,
            paddingHorizontal: 5,
            paddingVertical: 3,
            borderRadius: 18
          }}
        />
      </View>
      {items.contents.map((item, index) => {
        return (
          <View key={item._id} style={styles.messageRow}>
            <View style={styles.bubble}>
              <Label
                stl={{ marginBottom: 6, color: "#000" }}
                lable={item.contact}
                type="subheader"
              />
              <View style={styles.footer}>
                <Label
                  lable={new Date(item.createdAt || "").toLocaleTimeString(
                    "fa-IR",
                    {
                      hour: "2-digit",
                      minute: "2-digit"
                    }
                  )}
                  stl={{ fontSize: 13 }}
                  type="caption"
                />
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default ReportViewItem;

const styles = StyleSheet.create({
  container: { flex: 1 },
  messageRow: {
    flexDirection: "row",
    paddingHorizontal: 10,
    marginVertical: 6,
    justifyContent: "flex-end"
  },
  bubble: {
    maxWidth: "80%",
    padding: 10,
    borderRadius: 16,
    backgroundColor: "#dcf8c6", // WhatsApp green
    borderTopRightRadius: 0,
    ...getShadowStyle()
  },
  time: {
    fontSize: 14,
    color: "#777",
    marginRight: 4
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end"
  }
});
