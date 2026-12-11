import ArchaiveRequestRecord from "@/components/ArchaiveRequestRecord";
import Avatar from "@/components/Avatar";
import CornerButton from "@/components/CornerButton";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Line from "@/components/Line";
import Loader from "@/components/Loader";
import ShowCarwashRecord from "@/components/ShowCarwashRecord";
import ShowChaingeOilItem from "@/components/ShowChaingeOilItem";
import ShowPelack from "@/components/ShowPelack";
import Colors from "@/constants/Colors";
import { IOperation, operationDoing } from "@/interface/technecian";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useGetMachinDetailsQuery } from "@/services/fleetApi";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const detailofmachine = (props: Props) => {
  const param: any = useRoute().params;
  const { data, isError, isLoading, isSuccess } = useGetMachinDetailsQuery({
    idmachin: param.id,
  });
  const { width } = useWindowDimensions();
  const dispatch = useDispatch();
  const showPageResult = (item: IOperation) => {
    dispatch(
      setSelectBox({
        content: <ShowChaingeOilItem itemData={item} />,
        title: "",
        descript: "",
      }),
    );
    router.push("/selectbox");
  };
  const showCarwash = (item: operationDoing) => {
    dispatch(
      setFormt({
        content: <ShowCarwashRecord items={item} />,
        title: "کارواش",
        descript: "",
      }),
    );
    router.push("/form");
  };
  const gasHandler = () => {
    router.push({
      pathname: "/(fleetmanager)/fleetmanager/gas",
      params: {
        machinId: param.id,
      },
    });
  };
  const reprorHandler = () => {
    router.push({
      pathname: "/(fleetmanager)/fleetmanager/report",
      params: {
        machinId: param.id,
      },
    });
  };
  return (
    <SafeAreaView>
      {isLoading ? (
        <Loader />
      ) : (
        data && (
          <HeaderBack>
            <View style={{ flexDirection: "row-reverse", gap: 10 }}>
              <ShowPelack
                pelack={data?.machine.pelack}
                style={{
                  top: 0,
                  borderLeftWidth: 0,
                  borderRightWidth: 0,
                }}
              />

              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Image
                  source={require("@/assets/images/kilometer_big.png")}
                  style={{ width: 32, height: 32 }}
                />
                <Label
                  lable={data?.machine.kilometers.kilometer}
                  type="caption"
                />
              </View>
            </View>
          </HeaderBack>
        )
      )}

      <ScrollView style={styles.container}>
        <View
          style={[
            styles.wrap,
            {
              flexDirection: width > 1000 ? "row" : "column",
            },
          ]}
        >
          <View style={styles.planright}>
            <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
              <View style={[styles.group]}>
                {data?.drivers.map((item, index) => {
                  return (
                    <Avatar
                      index={index}
                      item={{
                        imageprofile: item.imageprofile,
                        name: `راننده ${item.name}`,
                      }}
                      cordinate={60}
                      styleText={{
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                      type="column"
                    />
                  );
                })}
              </View>

              <CornerButton
                style={{ width: 100 }}
                image={require("@/assets/images/gas.png")}
                title="مدیریت سوخت"
                onPress={gasHandler}
              />
              <CornerButton
                style={{ width: 100 }}
                image={require("@/assets/images/event_r.png")}
                title="مدیریت کارکرد"
                onPress={reprorHandler}
              />
            </View>

            <View style={styles.group}>
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ flexDirection: "row", gap: 10 }}>
                  <Image
                    source={require("@/assets/images/car-wash.png")}
                    style={{ width: 22, height: 22 }}
                  />
                  <Label
                    lable={"کارواش"}
                    type="caption"
                    stl={{ fontSize: 12, right: -10 }}
                  />
                </View>
                <Label
                  lable={`${
                    data?.carwash[0]?.operations.length.toString() || 0
                  }بار`}
                  type="caption"
                  stl={{ fontSize: 12 }}
                />
              </View>
              <View style={{ width: "100%", maxHeight: 180 }}>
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
                      <>
                        <TouchableOpacity
                          key={item._id}
                          style={{
                            flexDirection: "row",
                            gap: 5,
                          }}
                          onPress={() => showCarwash(item)}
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
                        <Line />
                      </>
                    );
                  }}
                />
              </View>
            </View>
            <View style={styles.group}>
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ flexDirection: "row", gap: 10 }}>
                  <Image
                    source={require("@/assets/images/oil.png")}
                    style={{ width: 22, height: 22 }}
                  />
                  <Label
                    lable={"تعویض روغن"}
                    type="caption"
                    stl={{ fontSize: 12, right: -10 }}
                  />
                </View>
                <Label
                  lable={`${
                    data?.chaingeOil[0]?.operations.length.toString() || 0
                  }بار`}
                  stl={{ fontSize: 12 }}
                  type="caption"
                />
              </View>
              <View style={{ width: "100%", maxHeight: 180 }}>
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
                        style={{ paddingVertical: 5 }}
                        onPress={() => showPageResult(item)}
                      >
                        <View
                          style={{
                            width: "100%",
                            flexDirection: "row-reverse",
                            justifyContent: "space-between",
                          }}
                        >
                          <Label
                            lable={`${
                              convertToPersianDateTime(item.createdAt).split(
                                " ",
                              )[0]
                            } \n ${
                              convertToPersianDateTime(item.createdAt).split(
                                " ",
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
          </View>
          <View style={styles.planleft}>
            <View style={{ width: "100%" }}>
              <FlashList
                data={data?.request}
                keyExtractor={(item) => item._id.toString()}
                estimatedItemSize={50}
                contentContainerStyle={{ paddingVertical: 10 }}
                ListEmptyComponent={() => (
                  <EmptyList
                    title={`سابقه ای جهت تعمیر  ثبت نشده است`}
                    style={{ width: "100%", height: "100%" }}
                    textStyle={{
                      textAlign: "left",
                    }}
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default detailofmachine;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrap: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    ...getRTLStyle(),
  },
  planright: {
    gap: 10,
  },
  planleft: {
    flex: 1,
  },
  group: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    minHeight: 100,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 8,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    ...getShadowStyle(),
    ...getRTLStyle(),
  },
});
