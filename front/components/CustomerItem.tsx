import { ICustomer } from "@/interface/repair_item.interface";
import { getRTLStyle } from "@/ui/rtl";
import React from "react";
import { StyleSheet, View } from "react-native";
import Avatar from "./Avatar";
import Label from "./Label";

type Props = {
  items: ICustomer;
};

const CustomerItem = ({ items }: Props) => {
  return (
    <View style={styles.customer}>
      <Avatar
        item={{
          imageprofile: items.logo,
          name: ""
        }}
        titile={items.name}
        index={1}
        cordinate={60}
        styleContainer={{
          flex: 1,
          flexDirection: "row-reverse",
          justifyContent: "space-between",
          alignItems: "center"
        }}
        style={{ flex: 1, alignItems: "center" }}
        styleLabels={{ width: "100%" }}
        styleText={{
          flex: 1,
          alignItems: "center",
          flexDirection: "row"
        }}
      >
        <Label lable={`${items.count.toString()} مراجعه`} type="subheader" />
      </Avatar>
    </View>
  );
};

export default CustomerItem;

const styles = StyleSheet.create({
  customer: {
    flex: 1,
    flexDirection: "row",
    marginVertical: 10,
    justifyContent: "space-between",
    ...getRTLStyle()
  }
});
