import React from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

import DetailsItemMachin from "./DetailsItemMachin";

type Props = {
  title: string;
  backgrounColor: string;
  type: string;
  data: any;
  pressHandler: (item?: any) => void;
};

const RMRequestListShow = ({
  title,
  backgrounColor,
  type,
  data,
  pressHandler
}: Props) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          width: "100%",
          flexDirection: "row",
          justifyContent: "space-between"
        }}
      >
        <Label lable={`${data?.length} ${type}`} type="subheader" />
        <Label lable={title} type="caption" stl={{ fontSize: 14 }} />
      </View>

      <FlatList
        data={data}
        horizontal
        ListEmptyComponent={() => (
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 10
            }}
          >
            <Label lable="درخواستی ثبت نشده است" type="subheader" />
          </View>
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 10 }}
        keyExtractor={(_, index) => `req_${index.toString()}`}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity key={item._id} onPress={() => pressHandler(item)}>
              <DetailsItemMachin
                index={index}
                item={item}
                backgroundColor={backgrounColor}
              />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default RMRequestListShow;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    marginVertical: 10,
    alignItems: "flex-start"
  }
});
