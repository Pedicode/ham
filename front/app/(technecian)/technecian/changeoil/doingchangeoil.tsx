import EmptyList from "@/components/EmptyList";
import ShowRecordChangeOil from "@/components/ShowRecordChangeOil";
import { setChangeOil } from "@/redux/slices/changeOil.slice";
import { useGetAllChangeOilTechQuery } from "@/services/technecianApi";
import { FlashList } from "@shopify/flash-list";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const doing = (props: Props) => {
  const { data, isError, isFetching, isLoading, isSuccess, refetch } =
    useGetAllChangeOilTechQuery();
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      refetch(); // Refetch when screen is focused
    }, [refetch])
  );

  const showPageResult = (item: any) => {
    dispatch(setChangeOil(item));
    router.push("/technecian/changeOilpage");
  };
  return (
    <View style={styles.Container}>
      {data && data.length > 0 ? (
        <FlashList
          data={data}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          contentContainerStyle={{ paddingVertical: 10 }}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                key={item._id}
                style={{ marginVertical: 5 }}
                onPress={() => showPageResult(item)}
              >
                <ShowRecordChangeOil
                  count={item.operationCount}
                  lastDate={item.latestOperationDate || ""}
                  pelack={item.pelack}
                />
              </TouchableOpacity>
            );
          }}
        />
      ) : null}
      {data && data.length === 0 ? (
        <EmptyList
          title={`تعویض روغنی ثبت نشده است`}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
    </View>
  );
};

export default doing;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10
  }
});
