import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import ShowCarwashRecord from "@/components/ShowCarwashRecord";
import { operationDoing } from "@/interface/technecian";
import { setFormt } from "@/redux/slices/Form.slice";
import { useListMachineCarwashItemsQuery } from "@/services/repairmangApi";
import { convertToPersianDateTime } from "@/util/date";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { Line } from "react-native-svg";
import { useDispatch } from "react-redux";

type Props = {};

const Carwashdetailsreader = (props: Props) => {
  const param: any = useRoute().params;
  const dispatch = useDispatch();
  const { data, isLoading, error, isSuccess } = useListMachineCarwashItemsQuery(
    {
      pelack: param.pelack
    }
  );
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
        <Label lable={param.pelack} type="header" />
      </HeaderBack>

      <View style={{ flex: 1, paddingHorizontal: 20 }}>
        {isLoading ? <Loader /> : null}
        <FlashList
          data={data?.operations}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          ListEmptyComponent={() => (
            <EmptyList
              title={`هشداری ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          renderItem={({ item, index }) => {
            return (
              <>
                <TouchableOpacity
                  key={item._id}
                  style={{
                    flexDirection: "row",
                    gap: 5
                  }}
                  onPress={() => showCarwash(item)}
                >
                  <Image
                    source={require("@/assets/images/washing.png")}
                    style={{ width: 32, height: 32 }}
                  />
                  <Label
                    lable={convertToPersianDateTime(item.createdAt)}
                    type="subheader"
                  />
                </TouchableOpacity>
                <Line />
              </>
            );
          }}
        />
      </View>
    </View>
  );
};

export default Carwashdetailsreader;

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
