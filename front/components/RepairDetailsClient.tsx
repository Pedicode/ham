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
import Label from "./Label";
import Line from "./Line";

import Colors from "@/constants/Colors";
import { getRTLStyle } from "@/ui/rtl";
import { statusReader } from "@/ui/statusReader";
import EmptyList from "./EmptyList";
import HeaderRepairItem from "./HeaderRepairItem";
import ItemRepairingEqepment from "./ItemRepairingEqepment";
import RepairingItemList from "./RepairingItemList";
const pointerEventsValue:
  | "auto"
  | "none"
  | "box-none"
  | "box-only"
  | undefined = Platform.select({
  web: "none",
  default: "box-none"
});
type Props = {
  color: any;
  itemData: RepairRequest;
  index: number;
  status?: string;
  idr: string;
  type: "admin" | "client" | "org";
};

const RepairDetailsClient = ({
  color,
  itemData,
  index,
  idr,
  type,
  status
}: Props) => {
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
  useEffect(() => {
    setShowMore((prev) => !isFinished);
  }, [isFinished]);
  return (
    <LinearGradient
      colors={
        status && status === "disactive" ? [Colors.dark.error, "#fff"] : color
      }
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: -1 }}
      style={[
        styles.container,
        {
          opacity: status && status === "disactive" ? 0.5 : 1
        }
      ]}
    >
      {status && status === "disactive" ? (
        <Label
          lable={`درخواست لغو شده است`}
          type="caption"
          stl={{ color: "#fff" }}
        />
      ) : null}
      <View
        style={{
          width: "100%",

          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center"
        }}
        pointerEvents={pointerEventsValue}
      >
        <Label
          lable={statusReader(itemData.statusReapirmanager || "")}
          type="subheader"
          stl={{
            backgroundColor: Colors.dark.ifon_gray,
            padding: 5,
            borderRadius: 40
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
        </View>
        <View style={{ width: "100%", marginRight: 10 }}>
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
        </View>
      </View>
      <TouchableOpacity
        style={{
          padding: 10,

          borderRadius: 18,
          alignItems: "center",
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
            borderBottomWidth: 5,
            borderRadius: 1
          }}
        />
      </TouchableOpacity>
      {showMore ? (
        <View>
          <Line backgroundColor={color[1]} />
          <View>
            <HeaderRepairItem title="لوازم" disable={true} />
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
                    disable={true}
                  />
                );
              }}
            />
          </View>
          <View>
            <HeaderRepairItem title="تعمیرات" disable={true} />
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
                    disable={true}
                  />
                );
              }}
            />
          </View>
        </View>
      ) : null}
    </LinearGradient>
  );
};

export default RepairDetailsClient;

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
