import Avatar from "@/components/Avatar";
import Input from "@/components/Input";
import Label from "@/components/Label";
import { Size } from "@/constants/Size";
import { IUnits } from "@/interface/fleet.interface";
import { useGetUnitsQuery } from "@/services/fleetApi";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {};

const Units = (props: Props) => {
  const { data, error, isLoading, refetch } = useGetUnitsQuery(undefined, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const [records, setRecords] = useState<IUnits[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  useEffect(() => {
    if (searchQuery && data) {
      const result = data.filter((item) => item.name.includes(searchQuery));
      setRecords(() => result);
    } else setRecords(() => data!);
  }, [searchQuery]);
  const detailsHandler = (id: string) => {
    router.push({
      pathname: "/fleetmanager/unitsMachies",
      params: {
        id: id,
      },
    });
  };
  return (
    <View style={styles.container}>
      <View style={styles.wrap}>
        <View style={{ marginVertical: 20 }}>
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
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 10,
          }}
          ListEmptyComponent={() => (
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 10,
              }}
            >
              <Label lable="واحدی ثبت نشده است" type="subheader" />
            </View>
          )}
          keyExtractor={(item) => item._id!.toString()}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                style={{ alignItems: "flex-start" }}
                onPress={() => detailsHandler(item._id)}
              >
                <Avatar
                  key={item._id!.toString()}
                  item={{
                    name: item.workshop,
                    imageprofile: item.logo,
                    _id: item._id,
                  }}
                  styleLabels={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  type="row"
                  style={{
                    fontSize: 16,
                    textAlign: "center",
                    lineHeight: 15,
                  }}
                  styleContainer={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  styleText={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  cordinate={70}
                  numberOfLines={2}
                  index={index}
                />
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
};

export default Units;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  wrap: {
    width: Size.mobile.width,
    marginTop: 20,
    paddingHorizontal: 20,
    // ...getRTLStyle(),
    gap: 10,
  },
});
