import Avatar from "@/components/Avatar";
import EmptyList from "@/components/EmptyList";
import Input from "@/components/Input";
import MachineOfDriver from "@/components/MachineOfDriver";
import { Size } from "@/constants/Size";
import { IResponseDriverList } from "@/interface/fleet.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useGetAllDriversQuery } from "@/services/fleetApi";
import { getRTLStyle } from "@/ui/rtl";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Drivers = (props: Props) => {
  const { data, error, isLoading, refetch } = useGetAllDriversQuery(undefined, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
    pollingInterval: 5000,
    // Polling every 30 seconds
  });
  const [records, setRecords] = useState<IResponseDriverList[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();
  const detailsHandler = (item: any) => {
    dispatch(
      setSelectBox({
        content: <MachineOfDriver id={item.uid._id} item={item} />,
        descript: "",
        title: item.name,
      }),
    );
    router.push("/selectbox");
  };
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  useEffect(() => {
    if (searchQuery && data) {
      const result = data.filter((item) => item.name.includes(searchQuery));
      setRecords(() => result);
    } else setRecords(() => data!);
  }, [searchQuery]);
  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus]),
  );
  return (
    <View style={styles.container}>
      <View style={styles.wrap}>
        <View style={{ marginVertical: 20, paddingHorizontal: 20 }}>
          <Input
            value={searchQuery}
            valueState={setSearchQuery}
            placeHolder={"جستجو"}
            iconName={"binoculars"}
            autoFocus={false}
            keyboardType="default"
            autoCapitalize={"none"}
            errorType={"none"}
            maxLength={100}
            textAlign={"right"}
          />
        </View>
        <FlatList
          data={records}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            gap: 10,
            paddingBottom: 50,
          }}
          ListEmptyComponent={() => (
            <EmptyList
              title={`راننده ای ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          keyExtractor={(item) => item._id!.toString()}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                style={{ alignItems: "flex-start" }}
                onPress={() => detailsHandler(item)}
              >
                <Avatar
                  key={item._id!.toString()}
                  item={{ imageprofile: item.imageprofile, name: "" }}
                  index={index}
                  titile={item.name}
                  type="row"
                  style={{
                    textAlign: "right",
                    lineHeight: 15,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  styleContainer={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  styleLabels={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  styleText={{ justifyContent: "center", alignItems: "center" }}
                  cordinate={70}
                  numberOfLines={2}
                />
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
};

export default Drivers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  wrap: {
    flex: 1,
    top: 20,
    paddingHorizontal: 20,
    width: Size.mobile.width,
    ...getRTLStyle(),
    gap: 10,
  },
});
