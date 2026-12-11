import Colors from "@/constants/Colors";
import { IResponseDriverList } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle
} from "react-native";
import Label from "./Label";

type Props = {
  item: IResponseDriverList;
  titile?: string;
  index: number;
  type?: "row" | "column" | "column-reverse" | "row-reverse";
  cordinate?: number;
  style?: StyleProp<TextStyle>;
  styleLabels?: StyleProp<ViewStyle>;
  styleText?: StyleProp<ViewStyle>;
  styleContainer?: StyleProp<ViewStyle>;
  numberOfLines?: number;
  children?: React.ReactNode;
};

const Avatar = ({
  item,
  index,
  type = "column",
  cordinate = 80,
  titile,
  styleText,
  numberOfLines,
  styleContainer,
  style,
  children,
  styleLabels
}: Props) => {
  return (
    <View
      style={[
        {
          flexDirection: type,
          gap: 5
        },
        styleContainer
      ]}
    >
      <View
        style={[
          {
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between"
          },
          styleContainer
        ]}
      >
        {children}
        <View
          style={[
            {
              gap: 5,
              flexDirection: type,
              alignItems: "flex-end",
              ...getRTLStyle()
            },
            styleText
          ]}
        >
          <LinearGradient
            colors={["#F58529", "#DD2A7B", "#8134AF", "#515BD4"]}
            style={[styles.avatar, { width: cordinate, height: cordinate }]}
          >
            <View
              style={[
                styles.avatar,
                {
                  width: cordinate - 5,
                  height: cordinate - 5,
                  backgroundColor: "#fff"
                }
              ]}
            >
              <Image
                source={
                  item.imageprofile
                    ? { uri: item.imageprofile }
                    : require("@/assets/images/empl.png")
                }
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 500
                }}
                resizeMode="cover"
              />
            </View>
          </LinearGradient>
          <View style={[styleLabels]}>
            {titile ? (
              <Label
                lable={titile}
                type="caption"
                stl={style}
                numberOfLines={numberOfLines}
              />
            ) : null}
            {item.name ? (
              <Label
                lable={item.name}
                type="subheader"
                stl={style}
                numberOfLines={numberOfLines}
              />
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  avatar: {
    with: "auto",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 500,
    backgroundColor: Colors.dark.back_strong_gray,
    ...getRTLStyle()
  }
});
