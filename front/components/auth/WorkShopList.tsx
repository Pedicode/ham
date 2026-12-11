import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useGetWorkshopQuery } from "@/services/technecianApi";
import Label from "../Label";
import Avatar from "../Avatar";

type Props = {};

const WorkShopList = (props: Props) => {
  const { data, isLoading } = useGetWorkshopQuery(undefined, {
    pollingInterval: 10000
  });

  return (
    <View style={styles.container}>
      <Label lable="تعمیرگاه" type="caption" />
      <FlatList
        data={data}
        keyExtractor={(item, index) => `wor_${index}`}
        ListEmptyComponent={() => (
          <View>
            <Label
              lable="هنوز تعمیرگاهی شما را تایید نکرده است"
              type="subheader"
            />
          </View>
        )}
        renderItem={({ item, index }) => {
          return (
            <View>
              <Avatar
                index={index}
                item={{ name: item.workshop, imageprofile: item.logo }}
              />
            </View>
          );
        }}
      />
    </View>
  );
};

export default WorkShopList;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    alignItems: "flex-end",
    gap: 10
  }
});
