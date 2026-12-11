import Colors from "@/constants/Colors";
import { useGetMachiensQuery } from "@/services/fleetApi";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import FleetItemMachineList from "./FleetItemMachineList";
import Label from "./Label";

type Props = {};

const FleetMAchineList = (props: Props) => {
  const { data, error, isLoading } = useGetMachiensQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    pollingInterval: 30000 // Refetch every 30 seconds
    // Polling every 30 seconds
  });
  const width = useWindowDimensions().width;

  return (
    <View
      style={[
        styles.container,
        {
          width:
            Platform.OS === "web" && useWindowDimensions().width > 1000
              ? useWindowDimensions().width / 2
              : "100%"
        }
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between"
        }}
      >
        <TouchableOpacity
          onPress={() => {
            router.push("/fleetmanager/machines");
          }}
        >
          <Label
            type="subheader"
            lable={"مشاهده همه"}
            stl={{ color: Colors.dark.link }}
          />
        </TouchableOpacity>

        <View style={{ flexDirection: "row-reverse", gap: 10 }}>
          <Label lable="لیست ماشین ها" type="caption" />
          <Label lable={`تعداد ${data?.machines.length}`} type="subheader" />
        </View>
      </View>
      <View style={{ width: "100%", marginVertical: 5 }}>
        <FlatList
          data={data?.machines}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 10
          }}
          ListEmptyComponent={() => (
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 10
              }}
            >
              <Label lable="ماشینی ثبت نشده است" type="subheader" />
            </View>
          )}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item, index }) => {
            return (
              <FleetItemMachineList
                key={item._id.toString()}
                item={item}
                index={index}
              />
            );
          }}
        />
      </View>
    </View>
  );
};

export default FleetMAchineList;

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "flex-end"
  }
});
