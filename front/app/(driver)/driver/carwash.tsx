import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import ShowCarwashRecord from "@/components/ShowCarwashRecord";
import { operationDoing } from "@/interface/technecian";
import { setFormt } from "@/redux/slices/Form.slice";
import { useGetCarwashDriverQuery } from "@/services/driverApi";
import { convertToPersianDateTime } from "@/util/date";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Carwash = (props: Props) => {
  const param: any = useRoute().params;
  const machinId = param?.machinId ? param.machinId : "";
  const { data, isLoading } = useGetCarwashDriverQuery(
    { idMachine: machinId },
    {
      refetchOnFocus: true
    }
  );
  const dispatch = useDispatch();
  const showCarwash = (item: operationDoing) => {
    dispatch(
      setFormt({
        content: <ShowCarwashRecord items={item} />,
        title: "کارواش",
        descript: ""
      })
    );
    router.push("/form");
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="کارواش" type="subheader" />
          <Image
            source={require("@/assets/images/car-wash.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      {isLoading ? <Loader /> : null}

      <FlashList
        data={data}
        keyExtractor={(item) => item._id.toString()}
        ListEmptyComponent={() => (
          <EmptyList
            title={`کارواشی ثبت نشده است`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        showsVerticalScrollIndicator={false}
        estimatedItemSize={50}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity
              key={item._id}
              style={{ flexDirection: "row", gap: 5 }}
              onPress={() => showCarwash(item)}
            >
              <Image
                source={require("@/assets/images/washing.png")}
                style={{ width: 64, height: 64 }}
              />
              <Label
                lable={convertToPersianDateTime(item.createdAt)}
                type="subheader"
              />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Carwash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20
  },
  image: {
    width: 32,
    height: 32
  },
  row: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  }
});
