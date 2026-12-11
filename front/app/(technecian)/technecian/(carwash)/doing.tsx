import EmptyList from "@/components/EmptyList";
import FinishCarWash from "@/components/FinishCarWash";
import ShowPelack from "@/components/ShowPelack";
import { setFormt } from "@/redux/slices/Form.slice";
import { useGetCarwashTechQuery } from "@/services/technecianApi";
import { FlashList } from "@shopify/flash-list";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const doing = (props: Props) => {
  const { data, isError, isFetching, isLoading, isSuccess, refetch } =
    useGetCarwashTechQuery({ type: "doing" });
  const dispatch = useDispatch();
  const finishjob = (
    pelack: string[],
    _id: string,
    idOperation: string,
    startTime: string
  ) => {
    dispatch(
      setFormt({
        content: (
          <FinishCarWash
            pelack={pelack}
            _id={_id}
            idOperation={idOperation}
            startTime={startTime}
          />
        ),
        title: "اتمام شستشو",
        descript: ""
      })
    );
    router.push("/form");
  };
  useFocusEffect(
    useCallback(() => {
      refetch(); // Refetch when screen is focused
    }, [refetch])
  );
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
                onPress={() =>
                  finishjob(
                    item.pelack,
                    item._id,
                    item.operationDoing._id,
                    item.operationDoing.createdAt
                  )
                }
              >
                <ShowPelack pelack={item.pelack} />
              </TouchableOpacity>
            );
          }}
        />
      ) : null}
      {data && data.length === 0 ? (
        <EmptyList
          title={`کارواشی ثبت نشده است`}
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
