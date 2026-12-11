import EmptyList from "@/components/EmptyList";
import Pelack from "@/components/Pelack";
import ShowRecordCarwashItem from "@/components/ShowRecordCarwashItem";
import Colors from "@/constants/Colors";
import { IAllResponseCarwashTech } from "@/interface/technecian";
import { useGetAllCarwashTechQuery } from "@/services/technecianApi";
import { FlashList } from "@shopify/flash-list";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
type Props = {};

const done = (props: Props) => {
  const { data, isError, isFetching, isLoading, isSuccess, refetch } =
    useGetAllCarwashTechQuery({ type: "finish" });
  const [pelack, setPelack] = useState<Array<string>>([]);
  const [search, setSearch] = useState<IAllResponseCarwashTech[]>([]);
  useFocusEffect(
    useCallback(() => {
      refetch(); // Refetch when screen is focused
    }, [refetch])
  );
  useEffect(() => {
    pelack.join("").length === 8
      ? setSearch(() =>
          data!.filter((item) => item.pelack.join("") === pelack.join(""))
        )
      : setSearch(() => []);
  }, [pelack]);

  return (
    <View style={styles.Container}>
      <View style={{ top: -16, paddingHorizontal: 20 }}>
        <Pelack setPelack={setPelack} label="جستجو" type="subheader" />
      </View>
      {data && data.length > 0 ? (
        <FlashList
          data={search.length > 0 ? search : data}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          contentContainerStyle={{ paddingVertical: 10 }}
          renderItem={({ item, index }) => {
            return (
              <View
                key={item._id}
                style={{
                  marginVertical: 5,
                  paddingHorizontal: 20,
                  backgroundColor: Colors.dark.input_back,
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <ShowRecordCarwashItem
                  pelack={item.pelack}
                  count={item.operationDoing.length.toString()}
                  item={item.operationDoing}
                />
              </View>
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

export default done;

const styles = StyleSheet.create({
  Container: {
    flex: 1,

    paddingVertical: 10
  }
});
