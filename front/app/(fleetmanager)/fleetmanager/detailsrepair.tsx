import Avatar from "@/components/Avatar";
import CheckReaderItem from "@/components/CheckReaderItem";
import HeaderBack from "@/components/HeaderBack";
import InitialForm from "@/components/InitialForm";
import InterdusViacle from "@/components/InterdusViacle";
import Label from "@/components/Label";
import Line from "@/components/Line";
import RepairDetailsClient from "@/components/RepairDetailsClient";
import Colors from "@/constants/Colors";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useRepairingFleetQuery } from "@/services/fleetApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import Icon from "@expo/vector-icons/FontAwesome6";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const DetailsRepair = (props: Props) => {
  const param: any = useRoute().params;
  const dispatch = useDispatch();
  const { data, isLoading, isError, isFetching, refetch } =
    useRepairingFleetQuery({ idrequest: param.requestId });

  const { width } = useWindowDimensions();
  const showFinantioanl = () => {
    dispatch(
      setSelectBox({
        content: (
          <View style={{ marginVertical: 20, ...getRTLStyle() }}>
            <View style={{ paddingHorizontal: 20 }}>
              <Label
                lable={"لوازم"}
                type="caption"
                stl={{ color: Colors.dark.font_org }}
              />
              <View style={styles.row_group}>
                <View>
                  <Label
                    lable={"جمع کل "}
                    type="caption"
                    stl={{
                      paddingRight: 10,
                      fontSize: 14,
                    }}
                  />
                </View>
                <Label
                  lable={formatCurrencyIRR(data?.feeEquempment.final || 0)}
                  type="caption"
                />
              </View>
            </View>
            <Line />
            <View style={{ paddingHorizontal: 20 }}>
              <Label
                lable={"تعمیرات"}
                type="caption"
                stl={{ color: Colors.dark.font_org }}
              />
              <View style={styles.row_group}>
                <View>
                  <Label
                    lable={"جمع کل "}
                    type="caption"
                    stl={{
                      paddingRight: 10,
                      fontSize: 14,
                    }}
                  />
                </View>
                <Label
                  lable={formatCurrencyIRR(data?.feeRepairing.final || 0)}
                  type="caption"
                  stl={{
                    paddingRight: 10,
                    fontSize: 14,
                  }}
                />
              </View>
            </View>
            <Line />
            <View
              style={{
                paddingHorizontal: 20,
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Label
                lable={"جمع کل"}
                type="caption"
                stl={{ color: Colors.dark.font_org }}
              />
              <Label
                lable={formatCurrencyIRR(
                  +data?.feeEquempment.final! + +data?.feeRepairing.final!,
                )}
                type="caption"
                stl={{
                  paddingRight: 10,
                  fontSize: 17,
                }}
              />
            </View>
          </View>
        ),
        descript: "",
        title: "حساب و کتاب درخواست",
      }),
    );
    router.push("/selectbox");
  };
  const InitialHandler = () => {
    dispatch(
      setSelectBox({
        content: (
          <>
            <View style={{ ...getRTLStyle() }}>
              <View style={styles.row_group}>
                <View>
                  <Label
                    lable={"براورد هزینه تایید کارفرما"}
                    type="caption"
                    stl={{
                      paddingRight: 10,
                      fontSize: 14,
                    }}
                  />
                </View>
                <Label
                  lable={formatCurrencyIRR(data?.totalFinalFeeAfter || 0)}
                  type="caption"
                />
              </View>
            </View>
            {data ? (
              <FlatList
                data={data.request.requestRepairList}
                keyExtractor={(item) => item._id.toString()}
                renderItem={({ item, index }) => {
                  return (
                    <CheckReaderItem
                      color={[Colors.dark.card.color2, Colors.dark.card.color1]}
                      itemData={item}
                      index={index + 1}
                      idr={data!.request._id}
                      type={"technecian"}
                    />
                  );
                }}
              />
            ) : null}
          </>
        ),
        descript: "",
        title: "لیست آیتم های چکاپ اولیه",
      }),
    );
    router.push("/selectbox");
  };
  const flatListRef = React.useRef<FlatList>(null);
  const initialForm = (type: "in" | "out") => {
    if (data?.request.acceptMachin) {
      dispatch(
        setFormt({
          content: (
            <InitialForm acceptForm={data.request.acceptMachin} type={type} />
          ),
          descript: "",
          title: type === "in" ? "فرم تحویلی ماشین" : "فرم خروج ماشین",
        }),
      );
      router.push("/form");
    }
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={{ flexDirection: "row-reverse", gap: 15 }}>
          <View style={styles.btn}>
            <Image
              source={require("@/assets/images/kilometer_big.png")}
              style={{ width: 45, height: 45 }}
            />
            <Label
              lable={data?.request.machineDetails.kilometers.kilometer || ""}
              type="subheader"
              stl={{ fontSize: 16, top: 1 }}
            />
          </View>
          <TouchableOpacity onPress={InitialHandler} style={styles.btn}>
            <Image
              source={require("@/assets/images/checklist.png")}
              style={{ width: 32, height: 32 }}
            />
            <Label
              lable={"چکاپ"}
              type="caption"
              stl={{ fontSize: 10, top: -5 }}
            />
          </TouchableOpacity>
          {data?.request.acceptMachin?.statusFirs === "active" ? (
            <TouchableOpacity
              style={styles.btn}
              onPress={() => initialForm("in")}
            >
              <Image
                source={require("@/assets/images/checklist.png")}
                style={{ width: 32, height: 32 }}
              />
              <Label
                lable={"فرم تحویلی ماشین"}
                type="caption"
                stl={{ fontSize: 10, top: -5 }}
              />
            </TouchableOpacity>
          ) : null}
          {data?.request.acceptMachin?.statuslast === "active" ? (
            <TouchableOpacity
              style={styles.btn}
              onPress={() => initialForm("out")}
            >
              <Image
                source={require("@/assets/images/checklist.png")}
                style={{ width: 32, height: 32 }}
              />
              <Label
                lable={"فرم خروج ماشین"}
                type="caption"
                stl={{ fontSize: 10, top: -5 }}
              />
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity style={styles.btn} onPress={showFinantioanl}>
            <Icon
              name="circle-dollar-to-slot"
              size={32}
              color={Colors.dark.icon_input}
            />
            <Label
              lable={"حسابداری"}
              type="caption"
              stl={{ fontSize: 10, top: -5 }}
            />
            {/* <Label lable={"ثبت نهایی"} type="caption" stl={{ color: "#000" }} /> */}
          </TouchableOpacity>
        </View>
      </HeaderBack>
      <ScrollView showsHorizontalScrollIndicator={false}>
        <View
          style={[
            styles.wrap,
            {
              flexDirection: width > 1000 ? "row" : "column",
              gap: 10,
            },
          ]}
        >
          <View
            style={{
              justifyContent: "flex-start",
              alignItems: "center",
              width: width > 1000 ? width / 3 : "100%",
              paddingHorizontal: 20,
              gap: 10,
            }}
          >
            {data?.request ? (
              <InterdusViacle
                driverDetaile={data.request.driverDetaile || []}
                machine={data.request.machine}
                machineDetails={data.request.machineDetails}
              />
            ) : null}
            <View style={styles.repairmanager}>
              <Avatar
                index={0}
                item={{
                  imageprofile: data?.request.repairManagerDetails?.logo || "",
                  name: "تعمیرکار",
                }}
                type="row"
                cordinate={40}
                styleContainer={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
                titile={data?.request.repairManagerDetails?.workshop || ""}
                styleText={{ alignItems: "flex-start" }}
              />
            </View>
            <View style={styles.repairmanager}>
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Label lable="تاریخ پذیرش" type="subheader" />
                <Label
                  lable={data?.request?.dateAction.acceptanceAt || ""}
                  type="subheader"
                />
              </View>
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Label lable="تاریخ ارسال به تعمیرگاه" type="subheader" />
                <Label
                  lable={data?.request?.dateAction.sendToRepairAt || ""}
                  type="subheader"
                />
              </View>
              {data?.request?.dateAction.finishedAt ? (
                <View
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Label lable="تاریخ ارسال به تعمیرگاه" type="subheader" />
                  <Label
                    lable={data?.request?.dateAction.finishedAt || ""}
                    type="subheader"
                  />
                </View>
              ) : null}
            </View>
            {data?.request?.lastStatus.status === "delivered" ? (
              <View style={styles.repairmanager}>
                <View
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Label lable="تاریخ تحویل ماشین" type="subheader" />
                  <Label
                    lable={
                      convertToPersianDateTime(
                        data?.request.lastStatus.createdAt || "",
                      ) || ""
                    }
                    type="subheader"
                  />
                </View>
                <View
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Label lable="تحویل گیرنده" type="subheader" />
                  <Label
                    lable={data?.request.delivery?.nameOther || ""}
                    type="subheader"
                  />
                </View>
                <View
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Label lable="کیلومتر تحویلی" type="subheader" />
                  <Label
                    lable={data?.request.delivery?.kilometer || ""}
                    type="subheader"
                  />
                </View>
              </View>
            ) : null}
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ paddingHorizontal: 20, ...getRTLStyle() }}>
              <Label
                lable={`شما ${
                  (data && data.request.requestRepairList.length) || 0
                } مورد در لیست دارید :`}
                type="caption"
                stl={{ fontSize: 12 }}
              />
              <ScrollView horizontal>
                {data &&
                  data.request.requestRepairList.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={item._id}
                        style={styles.item}
                        onPress={() => {
                          flatListRef &&
                            flatListRef.current?.scrollToIndex({
                              index,
                              animated: true,
                              viewPosition: 0.1, // Center the item
                            });
                        }}
                      >
                        <View style={{ flexDirection: "row" }}>
                          {(index + 1)
                            .toString()
                            .split("")
                            .reverse()
                            .map((item, index) => (
                              <Icon
                                key={`num_s_${index}`}
                                name={item}
                                size={40}
                                color={Colors.dark.sub_title}
                              />
                            ))}
                        </View>
                        {item.statusReapirmanager === "finished_repairing" ? (
                          <View style={{ position: "absolute", right: 5 }}>
                            <Image
                              source={require("@/assets/images/ok.png")}
                              style={{ width: 20, height: 20 }}
                            />
                          </View>
                        ) : null}
                        <Label
                          lable={item.name}
                          type="subheader"
                          stl={{
                            fontSize: 12,
                            textAlign: "center",
                            lineHeight: 14,
                            width: 80,
                          }}
                          numberOfLines={2}
                        />
                      </TouchableOpacity>
                    );
                  })}
              </ScrollView>
            </View>

            <FlatList
              ref={flatListRef}
              data={data?.request.requestRepairList}
              contentContainerStyle={{
                paddingBottom: 100,
              }}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item) => item._id.toString()}
              renderItem={({ item, index }) => {
                return (
                  <RepairDetailsClient
                    status={item.status}
                    key={item._id.toString()}
                    color={[Colors.dark.card.color2, Colors.dark.card.color1]}
                    itemData={item}
                    index={index + 1}
                    idr={data?.request._id || ""}
                    type={"org"}
                  />
                );
              }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default DetailsRepair;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row_group: {
    flexDirection: "row",
    gap: 30,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  btn: {
    justifyContent: "center",
    alignItems: "center",
  },
  wrap: {
    flex: 2,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  item: {
    width: 80,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    height: 80,
    borderRadius: 19,
    marginHorizontal: 5,
  },
  repairmanager: {
    width: "100%",
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 8,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    ...getShadowStyle(),
    ...getRTLStyle(),
  },
});
