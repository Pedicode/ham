import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import LearnPerfomanceItem from "@/components/LearnPerfomanceItem";
import Line from "@/components/Line";
import Loader from "@/components/Loader";
import { useLcsolveQuery } from "@/services/commonApi";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

type Props = {};

const performanclearning = (props: Props) => {
  const { data, isLoading, error } = useLcsolveQuery();

  return (
    <View style={styles.container}>
      <HeaderBack />
      <View style={styles.wrap}>
        <Label
          lable="جدول عیب یابی در سیستم عملکرد الکتریکال و مکانیکال "
          type="header"
          stl={{ textAlign: "left" }}
        />
        <Line />
        {isLoading ? <Loader /> : null}
        <FlatList
          data={data}
          keyExtractor={(item) => item._id.toString()}
          contentContainerStyle={{ paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => <LearnPerfomanceItem items={item} />}
        />
      </View>
    </View>
  );
};

export default performanclearning;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10
  },
  wrap: {
    flex: 1,
    paddingHorizontal: 10,
    ...getRTLStyle()
  },
  item: {
    width: "100%",
    marginVertical: 5,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 18,
    ...getShadowStyle()
  }
});
