import Colors from "@/constants/Colors";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

type Props = {
  item: any;
};

const ItemConnectionWs = ({ item }: Props) => {
  const [colapse, setColapse] = React.useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => setColapse(() => !colapse)}
        style={{ flexDirection: "row", justifyContent: "space-between" }}
      >
        <View
          style={[
            {
              flexDirection: "row",
              gap: 1,
              justifyContent: "center",
              alignItems: "center"
            }
          ]}
        >
          <Icon name={colapse ? "chevron-down" : "chevron-up"} size={23} />
          <Label lable={item?.uid?.username} type="caption" />
        </View>
        <Label lable={item?.ip} type="subheader" />
        <Icon
          name={
            item.disconnectedAt
              ? "access-point-network-off"
              : item.connectedAt
              ? "access-point-network"
              : "upload-network-outline"
          }
          size={32}
          color={item.disconnectedAt ? Colors.dark.error : Colors.dark.link}
        />
      </TouchableOpacity>
      {colapse ? (
        <View
          style={{
            direction: "ltr",
            backgroundColor: Colors.dark.background,
            paddingHorizontal: 5,
            paddingVertical: 10
          }}
        >
          <View style={styles.row}>
            <Label lable={"host"} type="caption" />
            <Label lable={item?.host} type="subheader" />
          </View>
          <View style={styles.row}>
            <Label lable={"origin"} type="caption" />
            <Label lable={item?.origin} type="subheader" />
          </View>
          <View style={styles?.row}>
            <Label lable={"userAgent"} type="caption" />
            <Label
              lable={item.userAgent}
              type="subheader"
              numberOfLines={3}
              stl={{ width: "80%", textAlign: "left" }}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default ItemConnectionWs;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1
  },
  row: {
    width: "100%",
    flexDirection: "row",
    gap: 5,
    flexWrap: "wrap"
  }
});
