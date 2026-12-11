import EmptyList from "@/components/EmptyList";
import Loader from "@/components/Loader";
import RequestItem from "@/components/RequestItem";
import { useGetRepairedListQuery } from "@/services/driverApi";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

type Props = {};

const Repair = (props: Props) => {
  const { mycar } = useLocalSearchParams<{ mycar: string }>();
  const { data, refetch, isLoading, error } = useGetRepairedListQuery({
    mid: mycar
  });
  const RequestItemMemo = React.memo(RequestItem);
  return (
    <View style={styles.container}>
      {isLoading ? <Loader /> : null}

      <FlatList
        keyExtractor={(item) => item._id}
        data={data}
        ListEmptyComponent={() => (
          <EmptyList
            title={`سابقه تعمیر ثبت نشده است`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        renderItem={({ item, index }) => {
          return (
            <RequestItemMemo
              key={item._id}
              itemData={item}
              index={index}
              owner={item.machineDetails?.owner || false}
            />
          );
        }}
      />
    </View>
  );
};

export default Repair;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 5
  }
});
