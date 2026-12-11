import Label from "@/components/Label";
import Pelack from "@/components/Pelack";
import ShowPelack from "@/components/ShowPelack";
import {
  useGetMachiensQuery,
  useGetMachinCountModelQuery,
} from "@/services/fleetApi";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

type Props = {};

const Machines = (props: Props) => {
  const { width } = useWindowDimensions();
  const WIDTH_ITEM = width > 600 ? 280 : width;
  const number = width > 400 ? Math.floor((width - 40) / WIDTH_ITEM) : 1;

  const [pelack, setPelack] = useState<Array<string>>([]);
  const { data: amarCountMachin } = useGetMachinCountModelQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
  });
  const {
    data: machinList,
    error,
    isLoading,
  } = useGetMachiensQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
  });
  const showDetailMachin = (id: string) => {
    router.push({
      pathname: "/fleetmanager/detailofmachine",
      params: {
        id,
      },
    });
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          paddingHorizontal: 20,
          alignSelf: "flex-start",
          top: 20,
          width: width > 400 ? 400 : "100%",
        }}
      >
        <Pelack setPelack={setPelack} label="جستجو" type="subheader" />
      </View>
      <View style={[styles.wrap, { width }]}>
        <FlatList
          data={amarCountMachin}
          keyExtractor={(item, index) => `amar_${index}`}
          horizontal
          renderItem={({ item, index }) => {
            return (
              <View
                key={`count_${index}`}
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: 80, height: 80 }}
                  resizeMode="contain"
                />
                <Label
                  lable={item.label}
                  type="subheader"
                  numberOfLines={2}
                  stl={{
                    width: 200,

                    fontSize: 13,
                    textAlign: "center",
                    lineHeight: 15,
                  }}
                />
                <Label lable={item.count.toString()} type="caption" />
              </View>
            );
          }}
        />
      </View>

      <FlatList
        data={machinList?.machines}
        numColumns={number}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 10,
          rowGap: 10,
          paddingBottom: 50,
        }}
        ListEmptyComponent={() => (
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 10,
            }}
          >
            <Label lable="ماشینی ثبت نشده است" type="subheader" />
          </View>
        )}
        keyExtractor={(item) => item._id.toString()}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity
              onPress={() => showDetailMachin(item._id)}
              style={{
                width: WIDTH_ITEM,
                padding: 10,
              }}
              key={item._id}
            >
              <View
                style={{
                  flexDirection: "row-reverse",
                  gap: 10,
                  justifyContent: "flex-start",
                  alignItems: "center",
                }}
              >
                <Image
                  source={{ uri: item.machineID.image }}
                  style={{ width: 80, height: 80 }}
                  resizeMode="contain"
                />
                <Label
                  lable={`مدل ${item.machineID.model}${item.machineID.type}${item.machineID.typeMachein}`}
                  type="subheader"
                  stl={{ textAlign: "right", fontSize: 16 }}
                />
              </View>
              <ShowPelack
                pelack={item.pelack}
                style={{ top: 0, borderLeftWidth: 0, borderRightWidth: 0 }}
              />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Machines;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  wrap: {
    marginTop: 20,
    ...getRTLStyle(),
  },
});
