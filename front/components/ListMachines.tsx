import { useGetAllMachinQuery } from "@/services/machinApi";
import { FlashList } from "@shopify/flash-list";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import ItemMachinens from "./ItemMachinens";
import Loader from "./Loader";

type Props = {};

const ListMachines = (props: Props) => {
  const { data, isLoading, isSuccess, refetch } =
    useGetAllMachinQuery(undefined);
  const pressHandler = (id: string) => {
    router.push(`/driver/(machine)/(tabs)/${id}`);
  };
  useFocusEffect(
    useCallback(() => {
      refetch(); // Refetch when screen is focused
    }, [refetch])
  );
  return (
    <View style={[styles.container]}>
      {isLoading && <Loader />}
      {/* {!data?.length && <EmptyList />} */}
      {isSuccess && data?.length > 0 && (
        <FlashList
          data={data}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{ width: "100%", alignItems: "center" }}
              onPress={() => pressHandler(item._id)}
            >
              <ItemMachinens
                key={item._id.toString()}
                kilometer={item.kilometers.kilometer.toString()}
                model={`${item.machineID.type}-${item.machineID.model}-${item.machineID.description}`}
                pelak={item.pelack}
                statuse=""
                type={item.owner ? "own" : "org"}
                iamge={item.machineID.image}
              />
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

export default ListMachines;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1 // Ensure ListMachines takes up available space
  },
  listContent: {
    paddingBottom: 20
    // Optional spacing at the bottom
  }
});
