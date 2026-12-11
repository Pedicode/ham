import Avatar from "@/components/Avatar";
import GroupBox from "@/components/GroupBox";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import ShowPelack from "@/components/ShowPelack";
import { Size } from "@/constants/Size";
import { useGetMachinUnitQuery } from "@/services/fleetApi";
import { getRTLStyle } from "@/ui/rtl";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

type Props = {};

const UnitsMachies = (props: Props) => {
  const param: any = useRoute().params;

  const { data, isError, isLoading } = useGetMachinUnitQuery(
    { idf: param.id },
    { refetchOnFocus: true }
  );
  const showDetailMachin = (id: string) => {
    router.push({
      pathname: "/fleetmanager/detailofmachine",
      params: {
        id
      }
    });
  };
  return (
    <View style={styles.container}>
      {isLoading ? (
        <Loader />
      ) : (
        data && (
          <HeaderBack>
            <View
              style={{ paddingHorizontal: 20, width: 250, ...getRTLStyle() }}
            >
              <Avatar
                index={0}
                item={{
                  imageprofile: data?.fleet.logo || "",
                  name: data?.fleet.workshop || ""
                }}
                styleText={{ justifyContent: "center", alignItems: "center" }}
                cordinate={40}
                type="row"
              />
            </View>
          </HeaderBack>
        )
      )}
      <View style={styles.wrap}>
        <View style={styles.body}>
          <GroupBox lable="گروه بندی ماشین ها">
            <ScrollView
              style={{
                backgroundColor: "#fff",
                padding: 4,
                borderRadius: 10
              }}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {data?.counts.map((item, index) => {
                return (
                  <View
                    key={`count_${index}`}
                    style={{ justifyContent: "center", alignItems: "center" }}
                  >
                    <Image
                      source={{ uri: item.image }}
                      style={{ width: 50, height: 50 }}
                      resizeMode="contain"
                    />
                    <Label
                      lable={item.label}
                      type="subheader"
                      numberOfLines={3}
                      stl={{
                        width: 100,
                        fontSize: 13,
                        textAlign: "center",
                        lineHeight: 15
                      }}
                    />
                    <Label lable={item.count.toString()} type="caption" />
                  </View>
                );
              })}
            </ScrollView>
          </GroupBox>
          <GroupBox style={{ flex: 1 }} lable="لیست ماشین ها">
            <FlatList
              data={data?.machines}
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
                  <TouchableOpacity
                    onPress={() => showDetailMachin(item._id)}
                    key={item._id}
                  >
                    <View style={{ flexDirection: "row", gap: 10 }}>
                      <Image
                        source={{ uri: item.machineID.image }}
                        style={{ width: 40, height: 40 }}
                        resizeMode="contain"
                      />
                      <Label
                        lable={`مدل ${item.machineID.model}${item.machineID.description}${item.machineID.type}${item.machineID.typeMachein}`}
                        type="subheader"
                      />
                    </View>
                    <ShowPelack
                      pelack={item.pelack}
                      style={{
                        top: 0,
                        borderLeftWidth: 0,
                        borderRightWidth: 0
                      }}
                    />
                  </TouchableOpacity>
                );
              }}
            />
          </GroupBox>
        </View>
      </View>
    </View>
  );
};

export default UnitsMachies;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20
  },
  wrap: {
    flex: 1,
    width: "100%",
    alignItems: "center",

    ...getRTLStyle()
  },
  body: {
    width: Size.mobile.width
  }
});
