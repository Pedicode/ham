import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { RepairEnumStatus } from "@/interface/repair_item.interface";
import { RequestRepairDetails } from "@/interface/request.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { setRequestList } from "@/redux/slices/requestList.slice";
import { useAcceptChecupDriverMutation } from "@/services/driverApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { statusReader } from "@/ui/statusReader";
import { convertToPersianDateTime } from "@/util/date";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import CornerButton from "./CornerButton";
import DeliverForm from "./DeliverForm";
import FeeFinantial from "./FeeFinantial";
import Label from "./Label";
import Line from "./Line";
import RequestItemReader from "./RequestItemReader";
import TabMenu from "./TabMenu";

type Props = {
  itemData: RequestRepairDetails;
  index: number;
  owner: boolean;
};
let menuTab: any = [
  { id: "1", title: "مشکلات", icon: "account-wrench", disbale: false },
  { id: "2", title: "چکاپ", icon: "alert-circle-check", disbale: false },
  { id: "3", title: "تعمیرات", icon: "car-wrench", disbale: false },
  { id: "4", title: "فاکتور", icon: "cash-register", disbale: true },
  { id: "5", title: "تحویل", icon: "truck-check", disbale: false }
];
const RequestItem = ({ itemData, index, owner }: Props) => {
  const [currentTab, setCurrentTab] = useState(0);
  const dispatch = useDispatch();
  const [isOwner, setIsowner] = useState(false);
  useEffect(() => {
    if (owner) {
      menuTab[3].disbale = false;
    }
    switch (itemData.lastStatus.status) {
      case RepairEnumStatus.DELIVERING:
        menuTab[4].isFocus = true;
        setCurrentTab(() => 4);
        break;
      case RepairEnumStatus.DELIVERED:
        menuTab[4].isFocus = true;
        setCurrentTab(() => 4);
        break;
      case RepairEnumStatus.REPAIRING:
        menuTab[2].isFocus = true;
        setCurrentTab(() => 2);
        break;
      case RepairEnumStatus.SEND_CHEKLIST_FOR_ACCEPT:
        menuTab[1].isFocus = true;
        setCurrentTab(() => 1);
        setIsowner(() =>
          itemData.lastStatus.status ===
            RepairEnumStatus.SEND_CHEKLIST_FOR_ACCEPT && owner
            ? true
            : false
        );
        break;
      case RepairEnumStatus.ACCEP_TO_REPAIRING:
        menuTab[1].isFocus = true;
        setCurrentTab(() => 1);
        break;
      default:
        menuTab.forEach((item: any) => {
          if (item.isFocus !== undefined) {
            delete item.isFocus;
          }
        });
        // menuTab[0].isFocus = true;
        setCurrentTab(() => 0);
        break;
    }
  }, [itemData, owner]);

  useEffect(() => {
    if (itemData) {
      dispatch(setRequestList(itemData.requestRepairList));
    }
  }, [itemData]);

  const [acceptChecupDriver, { reset }] = useAcceptChecupDriverMutation({
    fixedCacheKey: "accep_checup"
  });
  const confirmHandler = () => {
    const data = {
      idr: itemData._id,
      status: RepairEnumStatus.ACCEP_TO_REPAIRING
    };
    acceptChecupDriver(data);
    reset();
    dispatch(
      setNotification({
        color: Colors.dark.success,
        buttonTitle: "",
        description: "درخواست شما با موفقیت ثبت شد",
        title: `چکاپ اولیه`,
        isOpen: true,
        icon: "check"
      })
    );
  };
  const height = useWindowDimensions().height;
  return (
    <Animated.View
      entering={FadeIn.delay(index * 100)}
      style={[styles.container, { height: height * 0.81 }]}
    >
      <View style={styles.header}>
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Image
            source={require("../assets/images/request.png")}
            style={{ width: 30, height: 30 }}
          />
          <Label lable="درخواست تعمیر" type="caption" />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          {[
            "request_to_fleet,request_to_repairmanager,not_acceptable_by_fleet,not_acceptable_by_repairmanager,cancel_by_requester"
          ].includes(itemData.lastStatus.status) ? (
            <>
              <CornerButton
                image={require("../assets/images/cancel.png")}
                justIcon={true}
                style={{
                  width: 43,
                  height: 43
                }}
              />
              <CornerButton
                image={require("../assets/images/edit.png")}
                justIcon={true}
                style={{
                  width: 43,
                  height: 43
                }}
              />
            </>
          ) : null}
        </View>
      </View>
      <View style={styles.row}>
        <Image
          source={require("../assets/images/status.png")}
          style={{ width: 40, height: 40 }}
        />
        <View>
          <Label lable="" type="caption" />
          <Label
            lable={statusReader(itemData.lastStatus.status)}
            type="caption"
            stl={{
              top: -3,
              fontSize: 12,
              color: Colors.dark.link,
              width: "90%",
              textAlign: "right"
            }}
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 20
        }}
      >
        <Label
          lable="فرم ورودی تعمیرگاه"
          type="caption"
          stl={{ color: Colors.dark.sub_title, fontSize: 16 }}
        />
        {itemData?.acceptMachin?.statusFirs && (
          <Label
            lable={statusReader(itemData?.acceptMachin?.statusFirs)}
            type="caption"
            stl={{ color: Colors.dark.sub_title, fontSize: 16 }}
          />
        )}
      </View>
      <Line />
      <View style={styles.row}>
        <Image
          source={require("../assets/images/date.png")}
          style={{ width: 30, height: 30 }}
        />
        <Label
          lable={`درخواست\n${
            convertToPersianDateTime(itemData.createdAt).split(" ")[0]
          } `}
          type="subheader"
        />
        <Label
          lable={`پذیرش تعمیرگاه\n${
            itemData.dateAction?.acceptanceAt
              ? itemData.dateAction?.acceptanceAt
              : "مشخص نشده است"
          } `}
          type="subheader"
        />
        <Label
          lable={`مراجعه به تعمیرگاه\n${
            itemData.dateAction?.sendToRepairAt
              ? itemData.dateAction?.sendToRepairAt
              : "مشخص نشده است"
          } `}
          type="subheader"
        />
      </View>

      <View>
        <TabMenu
          menuList={menuTab}
          curentTab={currentTab}
          setCurrentTab={setCurrentTab}
        />
      </View>
      {currentTab === 1 && (
        <Label
          lable={TextContain.fee}
          type="subheader"
          stl={{ paddingHorizontal: 10 }}
        />
      )}

      {currentTab === 1 && owner ? (
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {itemData.totalFinalFee ? (
            <>
              <Label
                lable="قیمت تقریبی:"
                type="caption"
                stl={{ color: Colors.dark.header, fontSize: 16 }}
              />
              <Label
                lable={formatCurrencyIRR(itemData.totalFinalFee)}
                type="caption"
                stl={{ color: Colors.dark.header, fontSize: 16 }}
              />
            </>
          ) : null}
        </View>
      ) : null}
      <Line />
      {[0, 1, 2].includes(currentTab) && (
        <View style={{ flex: 1 }}>
          {currentTab === 1 && isOwner ? (
            <>
              <Label
                lable="برای تایید آیتم های چکاپ لطفا روی هر آیتم بفشارید و وضعیت آن را مشخص کنید و بعد از مشخص کردن وضعیت آیتم های تعمیر دکمه تایید تعمیر را بفشارید"
                type="subheader"
                stl={{ color: "yellow", fontSize: 14 }}
              />
              <Button
                onPress={confirmHandler}
                title="تایید تعمیر"
                loader={false}
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 10
                }}
                labelStyle={{ fontSize: 16 }}
                image={require("@/assets/images/accept.png")}
              />
            </>
          ) : currentTab === 1 &&
            itemData.lastStatus.status === "accept_to_repairing" ? (
            <View>
              <Label
                lable="چکاپ اولیه را شما تایید کرده اید"
                type="subheader"
                stl={{ color: Colors.dark.error, fontSize: 16 }}
              />
            </View>
          ) : null}

          <FlatList
            data={itemData.requestRepairList}
            keyExtractor={(item) => item._id.toString()}
            style={{ top: -20 }}
            renderItem={({ item, index }) => {
              return (
                <RequestItemReader
                  key={item._id.toString()}
                  items={item}
                  index={index}
                  currenTab={currentTab}
                  owner={owner}
                  accept={!isOwner}
                  idr={itemData._id}
                />
              );
            }}
          />
        </View>
      )}
      {currentTab === 3 && <FeeFinantial idr={itemData._id} />}
      {currentTab === 4 ? (
        <DeliverForm
          idr={itemData._id}
          status={itemData.lastStatus.status}
          accept={itemData.acceptMachin?.statuslast}
        />
      ) : null}
    </Animated.View>
  );
};

export default RequestItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 10,

    // backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 12,
    ...getRTLStyle()
  },
  header: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between"
  },

  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center"
  }
});
