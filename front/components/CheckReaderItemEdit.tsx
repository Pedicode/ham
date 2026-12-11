import Colors from "@/constants/Colors";
import { RepairRequest } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import Avatar from "./Avatar";
import ItemConsidering from "./ItemConsidering";
import ItemConsideringRead from "./ItemConsideringRead";
import Label from "./Label";
import Line from "./Line";

type Props = {
  color: any;
  itemData: RepairRequest;
  index: number;
  idr: string;
  type: "technecian" | "repairmanager";
};

const CheckReaderItemEdit = ({ color, itemData, index, idr, type }: Props) => {
  return (
    <LinearGradient
      colors={color}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: -1 }}
      style={styles.container}
    >
      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flexDirection: "row" }}>
          {index
            .toString()
            .split("")
            .reverse()
            .map((item, index) => (
              <Icon
                key={`num_${index}`}
                name={item}
                size={40}
                color={Colors.dark.icon_input}
              />
            ))}
        </View>
        <View>
          <Label lable={itemData.name} type="caption" stl={{ color: "#000" }} />
          <Label
            lable={
              itemData.description
                ? itemData.description
                : "توضیحی از سمت درخواست کننده ثبت نشده است"
            }
            type="subheader"
            stl={{ flex: 1, color: "#000", paddingRight: 10 }}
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
                  style={{ color: "#000" }}
                  styleText={{ alignItems: "flex-start" }}
                />
              );
            })}
        </View>
      </View>
      <Line backgroundColor={color[1]} />
      {itemData.considering && (
        <FlatList
          data={itemData.considering}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item, index }) => {
            const content =
              type === "repairmanager" ? (
                <ItemConsidering
                  item={item}
                  index={index}
                  idlistr={itemData._id}
                  idr={idr}
                  type={type}
                />
              ) : (
                <ItemConsideringRead
                  item={item}
                  index={index}
                  idlistr={itemData._id}
                  idr={idr}
                  type={type}
                />
              );
            return content;
          }}
        />
      )}
    </LinearGradient>
  );
};

export default CheckReaderItemEdit;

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
