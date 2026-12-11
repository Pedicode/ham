import ArchaiveRequestRecord from "@/components/ArchaiveRequestRecord";
import Avatar from "@/components/Avatar";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import ShowCarwashRecord from "@/components/ShowCarwashRecord";
import ShowChaingeOilItem from "@/components/ShowChaingeOilItem";
import ShowPelack from "@/components/ShowPelack";
import Colors from "@/constants/Colors";
import { IOperation, operationDoing } from "@/interface/technecian";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useGetMachinDetailsRepairQuery } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Showrequestdetails = (props: Props) => {
  const param: any = useRoute().params;
  const [showCarwash, setShowCarwash] = useState(false);
  const [showOil, setShowOIl] = useState(false);
  const { data, isError, isLoading, isSuccess } =
    useGetMachinDetailsRepairQuery({
      idmachin: param.id
    });
  const dispatch = useDispatch();
  const showPageResult = (item: IOperation) => {
    dispatch(
      setSelectBox({
        content: <ShowChaingeOilItem itemData={item} />,
        title: "",
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const carwash = (item: operationDoing) => {
    dispatch(
      setFormt({
        content: <ShowCarwashRecord items={item} />,
        title: "کارواش",
        descript: ""
      })
    );
    router.push("/form");
  };
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {isLoading ? (
        <Loader />
      ) : (
        data && (
          <HeaderBack>
            <View style={{ width: 250 }}>
              {data?.machine?.pelack ? (
                <ShowPelack
                  pelack={data?.machine.pelack}
                  style={{ top: 0, borderLeftWidth: 0, borderRightWidth: 0 }}
                />
              ) : null}
            </View>
          </HeaderBack>
        )
      )}

      <View style={styles.wrap}>
        <View
          style={{
            flexDirection: "row",
            flexGrow: 1,
            flexWrap: "wrap"
          }}
        >
          <TouchableOpacity
            style={styles.group}
            onPress={() => {
              setShowCarwash(!showCarwash);
            }}
          >
            <View>
              <Image
                source={require("@/assets/images/car-wash.png")}
                style={{ width: 54, height: 54 }}
              />
              <Label lable={"کارواش"} type="subheader" />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.group}
            onPress={() => setShowOIl(!showOil)}
          >
            <View>
              <Image
                source={require("@/assets/images/oil.png")}
                style={{ width: 54, height: 54 }}
              />
              <Label lable={"تعویض روغن"} type="subheader" />
            </View>
          </TouchableOpacity>
          <View style={styles.group}>
            {data?.drivers.map((item, index) => {
              return (
                <Avatar
                  index={index}
                  item={{
                    imageprofile: item.imageprofile,
                    name: `راننده ${item.name}`
                  }}
                  cordinate={60}
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 10
                  }}
                  styleText={{ top: -8 }}
                  styleContainer={{
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                  type="column"
                />
              );
            })}
          </View>
          <View style={styles.group}>
            <View>
              <Image
                source={require("@/assets/images/kilometer_big.png")}
                style={{ width: 54, height: 54 }}
              />
              <Label
                lable={data?.machine.kilometers.kilometer}
                type="caption"
              />
            </View>
          </View>
        </View>
        {showCarwash ? (
          <View style={styles.group}>
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "space-between",
                marginVertical: 10
              }}
            >
              <View style={{ flexDirection: "row", gap: 10 }}>
                <Pressable onPress={() => setShowCarwash(() => false)}>
                  <Icon
                    name="close-circle-multiple"
                    size={22}
                    color={Colors.dark.error}
                  />
                </Pressable>
                <Image
                  source={require("@/assets/images/car-wash.png")}
                  style={{ width: 32, height: 32 }}
                />
                <Label lable={"کارواش"} type="subheader" />
              </View>
              <Label
                lable={`${
                  data?.carwash[0]?.operations.length.toString() || 0
                }بار`}
                type="subheader"
              />
            </View>
            <View style={{ width: "100%", height: 100 }}>
              <FlashList
                data={data?.carwash[0]?.operations}
                keyExtractor={(item) => item._id.toString()}
                showsVerticalScrollIndicator={false}
                estimatedItemSize={50}
                ListEmptyComponent={() => (
                  <Label lable={"موردی وجود ندارد"} type="subheader" />
                )}
                renderItem={({ item, index }) => {
                  return (
                    <TouchableOpacity
                      key={item._id}
                      style={{ flexDirection: "row", gap: 5 }}
                      onPress={() => carwash(item)}
                    >
                      <Image
                        source={require("@/assets/images/washing.png")}
                        style={{ width: 32, height: 32 }}
                      />
                      <Label
                        lable={convertToPersianDateTime(item.createdAt)}
                        type="subheader"
                      />
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </View>
        ) : null}
        {showOil ? (
          <View style={[styles.group, { width: "100%" }]}>
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "space-between",
                marginVertical: 10
              }}
            >
              <View style={{ flexDirection: "row", gap: 10 }}>
                <Pressable onPress={() => setShowOIl(() => false)}>
                  <Icon
                    name="close-circle-multiple"
                    size={22}
                    color={Colors.dark.error}
                  />
                </Pressable>
                <Image
                  source={require("@/assets/images/oil.png")}
                  style={{ width: 32, height: 32 }}
                />
                <Label lable={"تعویض روغن"} type="subheader" />
              </View>
              <Label
                lable={`${
                  data?.chaingeOil[0]?.operations.length.toString() || 0
                }بار`}
                type="subheader"
              />
            </View>

            <View style={{ width: "100%", height: 100 }}>
              <FlashList
                data={data?.chaingeOil[0]?.operations}
                keyExtractor={(item) => item._id.toString()}
                showsVerticalScrollIndicator={false}
                estimatedItemSize={50}
                ListEmptyComponent={() => (
                  <Label lable={"موردی وجود ندارد"} type="subheader" />
                )}
                renderItem={({ item, index }) => {
                  return (
                    <TouchableOpacity
                      key={item._id}
                      onPress={() => showPageResult(item)}
                    >
                      <View
                        style={{
                          width: "100%",
                          flexDirection: "row-reverse",
                          justifyContent: "space-between"
                        }}
                      >
                        <Label
                          lable={`${
                            convertToPersianDateTime(item.createdAt).split(
                              " "
                            )[0]
                          } \n ${
                            convertToPersianDateTime(item.createdAt).split(
                              " "
                            )[1]
                          }`}
                          stl={{ lineHeight: 14, textAlign: "center" }}
                          type="subheader"
                        />
                        <View style={{ flexDirection: "row", gap: 1 }}>
                          <Image
                            source={require("@/assets/images/kilometer_big.png")}
                            style={{ width: 21, height: 21 }}
                          />
                          <Label
                            lable={item.kilometer.toString()}
                            type="subheader"
                          />
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </View>
        ) : null}
        <View style={{ width: "100%" }}>
          <FlatList
            data={data?.request}
            keyExtractor={(item) => item._id.toString()}
            ListEmptyComponent={() => (
              <EmptyList
                title={`سابقه ای جهت تعمیر  ثبت نشده است`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            renderItem={({ item, index }) => {
              return (
                <ArchaiveRequestRecord
                  key={item._id}
                  index={index}
                  itemData={item}
                />
              );
            }}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default Showrequestdetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 50
  },
  wrap: {
    alignItems: "flex-end",
    justifyContent: "flex-start",
    paddingHorizontal: 10,
    ...getRTLStyle()
  },
  group: {
    paddingVertical: 10,
    paddingHorizontal: 10,

    justifyContent: "flex-start",
    alignItems: "flex-start"
  }
});
