import Colors from "@/constants/Colors";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import { useGetUnitsQuery } from "@/services/fleetApi";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  FlatList,
  I18nManager,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Avatar from "./Avatar";
import Label from "./Label";

type Props = {};
I18nManager.forceRTL(true);

const SubOrgans = (props: Props) => {
  const { data, error, isLoading, refetch } = useGetUnitsQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    pollingInterval: 30000
  });
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const dispatch = useDispatch();
  useEffect(() => {
    if (refrehs.isRefresh) {
      if (refrehs.message === "units") {
        refetch();
        dispatch(setRefresh({ isRefresh: false, message: "" }));
      }
    }
  }, [refrehs]);
  return (
    <View
      style={[
        styles.container,
        {
          direction: "rtl"
        }
      ]}
    >
      <View
        style={{
          flexDirection: "row-reverse",
          width: "100%",
          justifyContent: "space-between"
        }}
      >
        <TouchableOpacity
          onPress={() => {
            router.push("/fleetmanager/units");
          }}
        >
          <Label
            type="subheader"
            lable={"مشاهده همه"}
            stl={{ color: Colors.dark.link }}
          />
        </TouchableOpacity>

        <View style={{ flexDirection: "row-reverse", gap: 10 }}>
          <Label lable={`تعداد ${data?.length}`} type="subheader" />
          <Label lable="واحدها" type="caption" />
        </View>
      </View>
      <View style={{ width: "100%" }}>
        <FlatList
          data={data}
          horizontal
          style={{ flex: 1 }}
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
              <Label lable="واحدی ثبت نشده است" type="subheader" />
            </View>
          )}
          keyExtractor={(item) => item._id!.toString()}
          renderItem={({ item, index }) => {
            return (
              <Avatar
                key={item._id!.toString()}
                item={{
                  name: item.workshop,
                  imageprofile: item.logo,
                  _id: item._id
                }}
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
                index={index}
              />
            );
          }}
        />
      </View>
    </View>
  );
};

export default SubOrgans;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingLeft: 30
  }
});
