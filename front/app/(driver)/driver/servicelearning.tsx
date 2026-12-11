import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Line from "@/components/Line";
import Colors from "@/constants/Colors";
import { useLckeepQuery } from "@/services/commonApi";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { FlatList, SafeAreaView, StyleSheet, View } from "react-native";

type Props = {};

const servicelearning = (props: Props) => {
  const { data, isLoading, error } = useLckeepQuery();

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBack />
      <View style={styles.wrap}>
        <Label
          lable="جدول و چک لیست سرویس و نگهداری"
          type="header"
          stl={{
            textAlign: "left"
          }}
        />
        <Line />
        <FlatList
          data={data}
          keyExtractor={(item, index) =>
            item._id ? item._id : `learc_${index}`
          }
          renderItem={({ item, index }) => {
            return (
              <LinearGradient
                colors={[Colors.dark.topHeader.color1, Colors.dark.back_blue]}
                end={{ x: 0, y: 0 }}
                start={{ x: 1, y: 0 }}
                style={styles.item}
              >
                <Label
                  lable={item.typeService}
                  type="caption"
                  stl={{ color: "#adf9fbff", fontSize: 20 }}
                />
                <View style={{ paddingHorizontal: 10, gap: 10 }}>
                  {item.howDoneService.map((item, index) => {
                    return (
                      <Label
                        key={`row_${index}`}
                        lable={`${index + 1}) ${item}`}
                        type="subheader"
                        stl={{ fontSize: 16, color: "#fff" }}
                      />
                    );
                  })}
                </View>
              </LinearGradient>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default servicelearning;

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
