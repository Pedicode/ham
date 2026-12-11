import Colors from "@/constants/Colors";
import { IrequestArcive } from "@/interface/request.interface";
import { setFormt } from "@/redux/slices/Form.slice";
import { setRequestList } from "@/redux/slices/requestList.slice";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";

import React, { useEffect, useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import DeliverForm from "./DeliverForm";
import FeeFinantial from "./FeeFinantial";
import InitialForm from "./InitialForm";
import Label from "./Label";
import RequestItemRepairArcive from "./RequestItemRepairArcive";
import TabMenu from "./TabMenu";

type Props = {
  itemData: IrequestArcive;
  index: number;
};
let menuTab: any = [
  { id: "1", title: "تاریخ", icon: "timetable", disbale: false },
  { id: "2", title: "مشکلات", icon: "account-wrench", disbale: false },
  { id: "3", title: "چکاپ", icon: "alert-circle-check", disbale: false },
  { id: "4", title: "تعمیرات", icon: "car-wrench", disbale: false },
  { id: "5", title: "فاکتور", icon: "cash-register", disbale: false },
  { id: "6", title: "تحویل", icon: "truck-check", disbale: false },
];
const ArchaiveRequestRecord = ({ itemData, index }: Props) => {
  const [currentTab, setCurrentTab] = useState(0);
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const [isOwner, setIsowner] = useState(false);
  useEffect(() => {
    dispatch(setRequestList(itemData.requestRepairList));
  }, [itemData.requestRepairList]);
  const initialForm = (type: "in" | "out") => {
    if (itemData?.acceptMachin) {
      dispatch(
        setFormt({
          content: (
            <InitialForm acceptForm={itemData.acceptMachin} type={type} />
          ),
          descript: "",
          title: type === "in" ? "فرم تحویلی ماشین" : "فرم خروج ماشین",
        }),
      );
      router.push("/form");
    }
  };
  const finishRepair = itemData.status.find(
    (item) => item.status === "delivering",
  );
  const renderAnimation = () => {
    const animationSource = require("@/assets/animations/check.json");
    if (Platform.OS === "web") {
      const { Player } = require("@/assets/animations/ok.json");
      return (
        <Player
          autoplay
          loop
          src={animationSource}
          style={{ width: 100, height: 100 }}
        />
      );
    }

    const LottieView = require("lottie-react-native").default;
    return (
      <LottieView
        source={animationSource}
        autoPlay
        loop
        style={{ width: 100, height: 100 }}
      />
    );
  };
  return (
    <Animated.View
      entering={FadeIn.delay(index * 100)}
      style={styles.container}
    >
      <TabMenu
        menuList={menuTab}
        curentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />
      {currentTab === 0 && (
        <View
          style={[
            {
              alignItems: "flex-start",
              margin: 10,
              flexDirection: width > 700 ? "row" : "column",
            },
          ]}
        >
          <Image
            source={require("../assets/images/date.png")}
            style={{ width: 30, height: 30 }}
          />
          <View style={styles.clumn}>
            <Label
              lable={`درخواست`}
              type="subheader"
              stl={{ textAlign: "right", width: 100 }}
            />
            <Label
              lable={`${
                convertToPersianDateTime(itemData?.createdAt).split(" ")[0] ||
                "بدون تاریخ"
              } `}
              type="caption"
              stl={{ textAlign: "right" }}
            />
          </View>
          <View style={styles.clumn}>
            <Label
              lable={`پذیرش`}
              type="subheader"
              stl={{ textAlign: "right", width: 100 }}
            />
            <Label
              lable={`${
                itemData.dateAction?.acceptanceAt
                  ? itemData.dateAction?.acceptanceAt
                  : "مشخص نشده است"
              } `}
              type="caption"
              stl={{ textAlign: "right" }}
            />
          </View>
          <View style={styles.clumn}>
            <Label
              lable={`مراجعه`}
              type="subheader"
              stl={{ textAlign: "right", width: 100 }}
            />
            <Label
              lable={`${
                itemData.dateAction?.sendToRepairAt
                  ? itemData.dateAction?.sendToRepairAt
                  : "مشخص نشده است"
              } `}
              type="caption"
              stl={{ textAlign: "right" }}
            />
          </View>
          <View style={styles.clumn}>
            <Label
              lable={`پایان تعمیر`}
              type="subheader"
              stl={{ lineHeight: 15, textAlign: "right", width: 100 }}
            />
            <Label
              lable={`${
                convertToPersianDateTime(finishRepair?.createdAt || "").split(
                  " ",
                )[0]
              } \n ${
                convertToPersianDateTime(finishRepair?.createdAt || "").split(
                  " ",
                )[1]
              }`}
              type="caption"
              stl={{ lineHeight: 15, textAlign: "right" }}
            />
          </View>
          <View style={styles.clumn}>
            <Label
              lable={`تحویل ماشین`}
              type="subheader"
              stl={{ lineHeight: 15, textAlign: "right", width: 100 }}
            />
            <Label
              lable={`${
                convertToPersianDateTime(
                  itemData?.delivery?.createdAt || "",
                ).split(" ")[0]
              } \n ${
                convertToPersianDateTime(
                  itemData?.delivery?.createdAt || "",
                ).split(" ")[1]
              } `}
              type="caption"
              stl={{ lineHeight: 15, textAlign: "right" }}
            />
          </View>
        </View>
      )}

      {[1].includes(currentTab) && (
        <View>
          <FlashList
            data={itemData.requestRepairList}
            estimatedItemSize={100}
            keyExtractor={(item) => item._id.toString()}
            style={{ top: -20 }}
            renderItem={({ item, index }) => {
              return (
                <RequestItemRepairArcive
                  key={item._id.toString()}
                  items={item}
                  index={index}
                  currenTab={currentTab}
                  owner={false}
                  accept={false}
                  idr={itemData._id}
                />
              );
            }}
          />
        </View>
      )}

      {[2].includes(currentTab) && (
        <View>
          {itemData?.acceptMachin?.statusFirs === "active" ? (
            <TouchableOpacity
              style={styles.btn}
              onPress={() => initialForm("in")}
            >
              <View style={{ justifyContent: "center", alignItems: "center" }}>
                <Image
                  source={require("@/assets/images/checklist.png")}
                  style={{ width: 32, height: 32 }}
                />
                <Label
                  lable={"فرم تحویلی ماشین"}
                  type="caption"
                  stl={{ fontSize: 10, top: -5 }}
                />
              </View>
            </TouchableOpacity>
          ) : null}
          <FlashList
            data={itemData.requestRepairList}
            keyExtractor={(item) => item._id.toString()}
            style={{ top: -20 }}
            estimatedItemSize={100}
            renderItem={({ item, index }) => {
              return (
                <RequestItemRepairArcive
                  key={item._id.toString()}
                  items={item}
                  index={index}
                  currenTab={currentTab}
                  owner={false}
                  accept={true}
                  idr={itemData._id}
                />
              );
            }}
          />
        </View>
      )}

      {[3].includes(currentTab) && (
        <View>
          <FlashList
            estimatedItemSize={100}
            data={itemData.requestRepairList}
            keyExtractor={(item) => item._id.toString()}
            style={{ top: -20 }}
            renderItem={({ item, index }) => {
              return (
                <RequestItemRepairArcive
                  key={item._id.toString()}
                  items={item}
                  index={index}
                  currenTab={currentTab}
                  owner={false}
                  accept={false}
                  idr={itemData._id}
                />
              );
            }}
          />
        </View>
      )}
      {currentTab === 4 && <FeeFinantial idr={itemData._id} />}
      {currentTab === 5 && itemData.delivery ? (
        <DeliverForm
          idr={itemData._id}
          status={itemData.status[itemData.status.length - 1].status}
          accept={itemData.acceptMachin?.statuslast}
        />
      ) : null}

      {currentTab === 5 && !itemData.delivery ? (
        <Label lable={"هنوز ماشین در کارگاه می باشد"} type="button" />
      ) : null}
    </Animated.View>
  );
};

export default ArchaiveRequestRecord;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 12,
    marginVertical: 5,
    ...getRTLStyle(),
    ...getShadowStyle(),
  },
  header: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
  },

  clumn: {
    flexDirection: "column",
    gap: 10,
    flexWrap: "wrap",
    alignItems: "center",
    padding: 5,
  },
  btn: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  gr: {
    gap: 30,
    flexDirection: "row",
    alignItems: "flex-start",
  },
});
