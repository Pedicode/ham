import CustomerItem from "@/components/CustomerItem";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Input from "@/components/Input";
import Label from "@/components/Label";
import Line from "@/components/Line";
import Loader from "@/components/Loader";
import { Size } from "@/constants/Size";
import { ICustomer } from "@/interface/repair_item.interface";
import { useCustomersQuery } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {
  forign?: boolean;
};

const Customers = ({ forign }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [dataQuery, setDataQuery] = useState<ICustomer[]>([]);
  const { data, isLoading, refetch, error } = useCustomersQuery();
  const detailsHandler = (item: ICustomer) => {
    router.push({
      pathname: "/repairmanager/listOfrepairCustomer",
      params: {
        idFleet: item.fleetId,
        name: item.name,
        logo: item.logo
      }
    });
  };
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim() !== "") {
        const newData = data?.filter((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setDataQuery(() => (newData ? newData : []));
      } else {
        setDataQuery(() => (data ? data : []));
      }
    }, 300); // reduce delay for better UX
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, data]);
  useEffect(() => {
    if (data && searchQuery.trim() === "") {
      setDataQuery(data);
    }
  }, [data]);
  return (
    <View
      style={[
        styles.container,
        {
          marginTop: forign ? 0 : 50
        }
      ]}
    >
      {forign ? <HeaderBack /> : null}
      <View style={{ flex: 1, width: Size.mobile.width }}>
        <View style={{ flexDirection: "row-reverse", paddingHorizontal: 20 }}>
          <Image
            source={require("@/assets/images/customer.png")}
            style={{ width: 40, height: 40 }}
          />
          <Label lable={`${data?.length || 0}مشتری`} type="caption" />
        </View>
        <View style={styles.search}>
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
        <Line />
        {isLoading ? (
          <Loader />
        ) : dataQuery ? (
          <FlashList
            data={dataQuery}
            estimatedItemSize={50}
            keyExtractor={(item, index) => item._id.toString()}
            ListEmptyComponent={() => (
              <EmptyList
                title={`نتیجه ای یافت نشد`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            renderItem={({ item, index }) => {
              return (
                <TouchableOpacity
                  key={item._id}
                  style={{ width: "100%" }}
                  onPress={() => detailsHandler(item)}
                >
                  <CustomerItem items={item} />
                </TouchableOpacity>
              );
            }}
          />
        ) : (
          <EmptyList
            title={`تعمیر ثبت نشده است`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    marginVertical: 30
  },
  search: {
    ...getRTLStyle()
  }
});

export default Customers;
