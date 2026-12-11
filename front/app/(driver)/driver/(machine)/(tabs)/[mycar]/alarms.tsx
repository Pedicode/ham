import EmptyList from "@/components/EmptyList";
import ItemAlertChangeOil from "@/components/ItemAlertChangeOil";
import Loader from "@/components/Loader";
import { Size } from "@/constants/Size";
import { useGetAllertChangeOilQuery } from "@/services/repairItemApi";
import { FlashList } from "@shopify/flash-list";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";

type Props = {};

const Alarms = (props: Props) => {
  const { mycar } = useLocalSearchParams<{ mycar: string }>();
  const { data, isLoading, isFetching, refetch } = useGetAllertChangeOilQuery(
    { idmachin: mycar },
    {
      refetchOnFocus: true
    }
  );
  return (
    <View style={styles.container}>
      <View style={styles.wrap}>
        {isLoading ? <Loader /> : null}

        {data ? (
          <FlashList
            data={data.operations}
            keyExtractor={(item) => item._id.toString()}
            ListEmptyComponent={() => (
              <EmptyList
                title={`هشدار تعویضی  ثبت نشده است`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            showsVerticalScrollIndicator={false}
            estimatedItemSize={50}
            renderItem={({ item, index }) => {
              return <ItemAlertChangeOil services={item.Services} />;
            }}
          />
        ) : null}
      </View>
    </View>
  );
};

export default Alarms;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 20
  },
  wrap: {
    width: Platform.OS == "web" ? Size.mobile.width : "100%",
    height: "100%"
  }
});
