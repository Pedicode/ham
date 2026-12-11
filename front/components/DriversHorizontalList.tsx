import Colors from "@/constants/Colors";
import { useGetAllDriversQuery } from "@/services/fleetApi";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import {
  FlatList,
  I18nManager,
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import Avatar from "./Avatar";
import Label from "./Label";

type Props = {};
I18nManager.forceRTL(true);

const DriversHorizontalList = (props: Props) => {
  const { data, error, isLoading, refetch } = useGetAllDriversQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    pollingInterval: 30000 // Polling every 30 seconds
  });
  const width = useWindowDimensions().width;
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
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
            router.push("/fleetmanager/drivers");
          }}
        >
          <Label
            type="subheader"
            lable={"مشاهده همه"}
            stl={{ color: Colors.dark.link }}
          />
        </TouchableOpacity>

        <View style={{ flexDirection: "row-reverse", gap: 10 }}>
          <Label lable="راننده ها" type="caption" />
          <Label lable={`تعداد ${data?.length}`} type="subheader" />
        </View>
      </View>
      <View style={{ width: "100%" }}>
        <FlatList
          data={data}
          horizontal
          style={{ flex: 1 }}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 10,
            paddingBottom: Platform.OS !== "web" ? 100 : 0
          }}
          ListEmptyComponent={() => (
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 10
              }}
            >
              <Label lable="راننده ای ثبت نشده است" type="subheader" />
            </View>
          )}
          keyExtractor={(item) => item._id!.toString()}
          renderItem={({ item, index }) => {
            return (
              <Avatar
                key={item._id!.toString()}
                item={item}
                index={index}
                style={{
                  width: 80,
                  fontSize: 10,
                  textAlign: "center",
                  lineHeight: 15
                }}
                styleText={{
                  justifyContent: "center",
                  alignItems: "center"
                }}
                styleContainer={{
                  justifyContent: "center",
                  alignItems: "center"
                }}
                cordinate={50}
                numberOfLines={2}
              />
            );
          }}
        />
      </View>
    </View>
  );
};

export default DriversHorizontalList;

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-end"
  }
});
