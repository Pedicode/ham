import { RepairRequest } from "@/interface/fleet.interface";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Avatar from "./Avatar";
import Label from "./Label";
import Line from "./Line";

import Colors from "@/constants/Colors";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useFinishedRepairingItemMutation } from "@/services/technecianApi";
import { getRTLStyle } from "@/ui/rtl";
import { statusReader } from "@/ui/statusReader";
import { router } from "expo-router";
import { useDispatch } from "react-redux";
import AddEquempment from "./AddEquempment";
import AddRepairment from "./AddRepairment";
import Button from "./Buttom";
import Confirm from "./Confirm";
import EmptyList from "./EmptyList";
import HeaderRepairItem from "./HeaderRepairItem";
import ItemRepairingEqepment from "./ItemRepairingEqepment";
import RepairingItemList from "./RepairingItemList";

type Props = {
  color: any;
  itemData: RepairRequest;
  index: number;
  idr: string;
  type: "admin" | "client";
};
const pointerEventsValue:
  | "auto"
  | "none"
  | "box-none"
  | "box-only"
  | undefined = Platform.select({
  web: "none",
  default: "box-none"
});
const RepairAction = ({ color, itemData, index, idr, type }: Props) => {
  const dispatch = useDispatch();
  const addEquepment = () => {
    dispatch(
      setSelectBox({
        content: (
          <AddEquempment
            idr={idr}
            idrequestItem={itemData._id}
            item={null}
            type={type}
          />
        ),
        title: "افزودن تجهیزات",
        descript: itemData.name
      })
    );
    router.push("/selectbox");
  };
  const addReapiment = () => {
    dispatch(
      setSelectBox({
        content: (
          <AddRepairment
            idr={idr}
            idrequestItem={itemData._id}
            item={null}
            type={type}
          />
        ),
        title: "افزودن تعمیر",
        descript: itemData.name
      })
    );
    router.push("/selectbox");
  };
  const [finishedRepairingItem, { reset, error, isSuccess }] =
    useFinishedRepairingItemMutation({
      fixedCacheKey: "finished_reparing"
    });
  const ConfirmHandler = () => {
    const sendRequest = {
      idrequest: idr,
      requestListID: itemData._id
    };
    finishedRepairingItem(sendRequest);
    router.back();
    dispatch(
      setRefresh({
        isRefresh: true,
        message: "refetch_WaitingAccept"
      })
    );
    reset();
  };
  const reportFinishedHandler = () => {
    dispatch(
      setSelectBox({
        content: <Confirm ConfirmHandler={ConfirmHandler} />,
        descript: "",
        title: itemData.name
      })
    );
    router.push("/selectbox");
  };
  const [showMore, setShowMore] = useState(true);
  const [isFinished, setIsfinished] = useState(false);
  const clickhandler = () => {
    setShowMore((prev) => !prev);
  };
  useEffect(() => {
    itemData &&
      setIsfinished(
        itemData.statusReapirmanager === "finished_repairing" ? true : false
      );
  }, [itemData]);

  return (
    <LinearGradient
      colors={
        isFinished ? [Colors.dark.card.color1, Colors.dark.card.color2] : color
      }
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: -1 }}
      style={[styles.container]}
    >
      <View
        style={{
          width: "90%",
          flexDirection: "row",

          justifyContent: "space-between",
          alignItems: "center"
        }}
        pointerEvents={pointerEventsValue}
      >
        <Label
          lable={statusReader(itemData.statusReapirmanager || "") || ""}
          type="subheader"
          stl={{
            backgroundColor: Colors.dark.ifon_gray,
            padding: 5,
            borderRadius: 15
          }}
        />
      </View>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flexDirection: "row", gap: 10 }}>
          {index
            .toString()
            .split("")
            .reverse()
            .map((item, index) => (
              <Icon
                key={`num_${index}`}
                name={item}
                size={
                  itemData?.statusReapirmanager === "finished_repairing"
                    ? 20
                    : 40
                }
              />
            ))}
          {isFinished ? (
            <View>
              <Icon name={"clipboard-check"} size={40} />
            </View>
          ) : null}
        </View>
        <View style={{ width: "100%", marginRight: 10, zIndex: 9999999999 }}>
          <Label lable={itemData.name} type="caption" />
          <Label
            lable={
              itemData.description
                ? itemData.description
                : "توضیحی از سمت درخواست کننده ثبت نشده است"
            }
            type="subheader"
            stl={{ paddingRight: 10 }}
          />

          {itemData.uidTechnicianDetails &&
            itemData.uidTechnicianDetails.map((item, index) => {
              return (
                <Avatar
                  key={`avatar_${index}`}
                  item={{
                    imageprofile: item.imageprofile,
                    name: `تکنسین : ${item.name}`
                  }}
                  index={index}
                  cordinate={35}
                  type="row"
                  styleContainer={{ alignItems: "center", width: "auto" }}
                  styleText={{ alignItems: "flex-start" }}
                />
              );
            })}
          <View style={{ top: isFinished ? 10 : 0 }}>
            {type === "client" && !isFinished ? (
              <Button
                title="اتمام تعمیر"
                image={require("@/assets/images/confirm.png")}
                labelStyle={{ textAlign: "center" }}
                width={"50%"}
                style={{
                  marginVertical: 10,
                  flexDirection: "row",
                  gap: 10
                }}
                onPress={reportFinishedHandler}
              />
            ) : null}
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={{
          padding: 10,

          alignItems: "center",
          borderRadius: 18,
          justifyContent: "center",
          zIndex: 99999
        }}
        onPress={clickhandler}
      >
        <Label
          lable={showMore ? "بستن جزئیات " : "نمایش جزئیات"}
          type="caption"
          stl={{
            borderBottomColor: Colors.dark.button,
            borderBottomWidth: 5
          }}
        />
      </TouchableOpacity>
      {showMore ? (
        <View>
          <Line backgroundColor={color[1]} />
          <View>
            <HeaderRepairItem
              title="لوازم"
              addHandle={addEquepment}
              disable={isFinished && type == "client" ? true : false}
            />
            <FlatList
              data={itemData.equepmentList}
              keyExtractor={(item) => item._id.toString()}
              ListEmptyComponent={() => (
                <EmptyList
                  title={`لوازم تعمیراتی برای ${itemData.name} ثبت نشده است`}
                />
              )}
              renderItem={({ item, index }) => {
                return (
                  <ItemRepairingEqepment
                    itemEquepment={item}
                    index={index}
                    idlistr={itemData._id}
                    idr={idr}
                    type={type}
                    disable={isFinished && type == "client" ? true : false}
                  />
                );
              }}
            />
          </View>
          <View>
            <HeaderRepairItem
              title="تعمیرات"
              addHandle={addReapiment}
              disable={isFinished && type == "client" ? true : false}
            />
            <FlatList
              data={itemData.repairment}
              ListEmptyComponent={() => (
                <EmptyList
                  title={` تعمیراتی برای ${itemData.name} ثبت نشده است`}
                />
              )}
              keyExtractor={(item) => item._id.toString()}
              renderItem={({ item, index }) => {
                return (
                  <RepairingItemList
                    itemReapir={item}
                    index={index}
                    idlistr={itemData._id}
                    idr={idr}
                    type={type}
                    disable={isFinished && type == "client" ? true : false}
                  />
                );
              }}
            />
          </View>
        </View>
      ) : (
        ""
      )}
    </LinearGradient>
  );
};

export default RepairAction;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 10,
    marginVertical: 5,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 18,
    ...getRTLStyle(),
    ...getShadowStyle()
  }
});
