import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { CheckupRedaerFleet } from "@/interface/fleet.interface";
import { RepairEnumStatus } from "@/interface/repair_item.interface";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useFinalRequstFleetMutation } from "@/services/fleetApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import Confirm from "./Confirm";
import HeaderOfRequestFleet from "./HeaderOfRequestFleet";
import Label from "./Label";
import RepairItem from "./RepairItem";

type Props = {
  items: CheckupRedaerFleet;
};

const RepairList = ({ items }: Props) => {
  const [
    finalRequstFleet,
    { isLoading, isError, isSuccess, data, error, reset }
  ] = useFinalRequstFleetMutation({
    fixedCacheKey: "finalRequstFleet"
  });
  const confirmHandler = () => {
    const data = {
      idr: items.request._id,
      status: RepairEnumStatus.ACCEP_TO_REPAIRING
    };
    finalRequstFleet(data);
    dispatch(
      setRefresh({
        isRefresh: true,
        message: "refetch_sendAccept"
      })
    );
    reset();

    router.push("/(fleetmanager)/fleetmanager/(tabs)/repairs");
  };
  const dispatch = useDispatch();
  const sendHandler = () => {
    dispatch(
      setSelectBox({
        content: <Confirm ConfirmHandler={confirmHandler} />,
        descript: "",
        title: "تایید لیست اولیه"
      })
    );
    router.push("/selectbox");
  };
  const cancelHandler = () => {
    const data = {
      idr: items.request._id,
      status: RepairEnumStatus.NOT_ACCEPTABLE_BY_FLEET
    };
    finalRequstFleet(data);
    reset();
    router.back();
  };

  return (
    <View style={styles.container}>
      <HeaderOfRequestFleet
        sendHandler={sendHandler}
        cancelHandler={cancelHandler}
        action={true}
        sendData={""}
        titleOk="تایید لیست اولیه"
        titleCancel="لغو درخواست"
      />
      <View
        style={{ paddingVertical: 10, paddingHorizontal: 20, ...getRTLStyle() }}
      >
        <Label lable="چکاپ اولیه" type="header" />
        <Label
          lable={TextContain.fee}
          type="subheader"
          stl={{ fontSize: 15 }}
        />
      </View>
      <LinearGradient
        colors={[Colors.dark.machine_back_own, Colors.dark.header]}
        style={{
          flexDirection: "row-reverse",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 20,
          marginVertical: 10
        }}
        end={{ x: 0, y: 0 }}
        start={{ x: 1, y: 0 }}
      >
        <Label lable="قیمت اولیه" type="caption" stl={{ color: "#000" }} />
        <Label
          lable={formatCurrencyIRR(items.totalFinalFee)}
          type="header"
          stl={{ color: "#000" }}
        />
      </LinearGradient>

      <View
        style={{ ...getRTLStyle(), marginVertical: 10, paddingHorizontal: 20 }}
      >
        <Label lable="موارد تشخیص اولیه" type="header" />
        <Label
          lable="برای تایید / عدم تعمیر برروی هر آیتم بفشارید و `تایید / عدم` تایید انتخاب کنید"
          type="subheader"
          stl={{ fontSize: 16, color: Colors.dark.topHeader.color1 }}
        />
      </View>
      <FlatList
        data={items.request.requestRepairList}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{
          paddingBottom: 30
        }}
        renderItem={({ item, index }) => {
          return (
            <RepairItem index={index} data={item} idr={items.request._id} />
          );
        }}
      />
    </View>
  );
};

export default RepairList;

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
