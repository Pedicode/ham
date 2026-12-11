import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import { IResponseDriverList } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle
} from "react-native";
import Avatar from "./Avatar";
import Label from "./Label";

type Props = {
  pelak: string[];
  kilometer: string;
  model: string;
  acceptanceAt: string;
  delivered: string;
  iamge: string;
  statuse: string;
  driver?: string;
  type: "own" | "org";
  avatar?: IResponseDriverList;
  color?: any;
  style?: StyleProp<ViewStyle>;
  machineStyle?: StyleProp<ViewStyle>;
};
const WIDTH_ITEM = Size.mobile.width_footer;
const LEFT_PANEL = WIDTH_ITEM / 2.3;
const RIGHT_PANEL = WIDTH_ITEM / 2.2;

const ArchiveItem = ({
  kilometer,
  model,
  pelak,
  statuse,
  driver,
  iamge,
  avatar,
  type,
  color,
  acceptanceAt,
  delivered,
  machineStyle,
  style
}: Props) => {
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={
          color
            ? color
            : type == "own"
            ? [Colors.dark.machine_back_own, Colors.dark.width_title]
            : [Colors.dark.text_with, Colors.dark.background]
        }
        style={styles.linear}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.left_panel}>
          <View style={styles.pelak}>
            <View style={styles.iran_felag}>
              <Image
                source={require("../assets/images/felag_iran.png")}
                style={{ top: 5 }}
              />
              <Text style={styles.iran}>I.R {"\n"} IRAN</Text>
            </View>
            <View style={styles.pelak_number}>
              <Text style={styles.pelak_number_text}>
                {pelak[2]} {pelak[1]} {pelak[0]}
              </Text>
            </View>
            <View style={styles.pleka_city}>
              <Text
                style={{
                  fontFamily: "Shabnam-Bold",
                  color: "black",
                  top: Platform.OS == "web" ? -2 : 2,
                  fontSize: 10
                }}
              >
                ایران
              </Text>
              <Text style={styles.pelak_city_text}>
                {pelak[pelak.length - 1]}
              </Text>
            </View>
          </View>
          <View style={styles.kilometer}>
            <Label
              lable={`IN:${acceptanceAt}`}
              type="caption"
              stl={{ color: Colors.dark.back_form_back }}
            />
            <Label
              lable={`OUT:${delivered}`}
              type="caption"
              stl={{ color: Colors.dark.back_form_back, fontSize: 13 }}
            />
          </View>
        </View>
        <View style={styles.right_panel}>
          <View
            style={[
              styles.image_machine,
              {
                borderColor:
                  type == "own"
                    ? Colors.dark.machine_back_own
                    : Colors.dark.machine_back_org,
                borderWidth: 0.1
              },
              machineStyle
            ]}
          >
            {iamge && (
              <Image
                source={{ uri: iamge }}
                style={{ width: "90%", height: "90%", borderRadius: 500 }}
                resizeMode="contain"
              />
            )}
          </View>
          <View
            style={{
              flexDirection: "row",
              transform: [{ scale: 0.8 }],
              position: "absolute",
              left: -10,
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <Text style={styles.kilometer_text_num}>{kilometer}</Text>
            <Image
              source={require("../assets/images/kilometer.png")}
              style={{ width: 30, height: 30 }}
            />
          </View>
          <View style={{ width: "100%" }}>
            <View
              style={{
                marginRight: statuse ? 70 : 0,
                top: statuse ? -10 : 20
              }}
            >
              <Text style={styles.model} numberOfLines={statuse ? 1 : 2}>
                {model}
              </Text>
            </View>
            {statuse ? (
              <View style={{ marginRight: 10, top: 1 }}>
                <Text style={styles.status_title}>
                  {TextContain.status_title}
                </Text>
                <Text style={styles.status_des} numberOfLines={1}>
                  {statuse}
                </Text>
              </View>
            ) : null}
            {avatar?.name ? (
              <View
                style={{
                  top: statuse ? 0 : 20
                }}
              >
                <Avatar
                  index={1}
                  item={avatar}
                  cordinate={30}
                  type="row"
                  style={{ color: "#000", textAlign: "left", lineHeight: 16 }}
                />
              </View>
            ) : null}
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

export default ArchiveItem;

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    height: 150,
    maxHeight: 220,

    flexDirection: "row",
    overflow: "visible",
    marginVertical: 5
  },
  linear: {
    borderRadius: 12,
    height: 120,
    maxHeight: 220,
    ...getShadowStyle(),
    flexDirection: "row"
  },
  left_panel: {
    width: LEFT_PANEL,
    borderRightWidth: 5,
    borderRightColor: Colors.dark.border_dark_gr
  },
  right_panel: {
    width: RIGHT_PANEL,
    paddingVertical: 20,
    paddingHorizontal: 10,
    ...getRTLStyle()
  },
  pelak: {
    width: "100%",
    height: 50,
    borderBottomColor: Colors.dark.border_dark_gr,
    borderBottomWidth: 5,
    flexDirection: "row"
  },
  kilometer: {
    paddingHorizontal: 5,
    paddingVertical: 5,
    height: "59%",
    width: "100%"
  },
  iran_felag: {
    width: 30,
    height: "100%",
    backgroundColor: "#00339B",
    borderTopLeftRadius: 12,
    justifyContent: "space-between",
    alignItems: "center"
  },
  iran: {
    color: "white",
    fontSize: 8,

    textAlign: "center",
    marginTop: 3
  },
  pelak_number: {
    justifyContent: "center",
    alignItems: "center",
    ...getRTLStyle(),
    paddingHorizontal: 3
  },
  pleka_city: {
    justifyContent: "center",
    alignItems: "center",
    width: "25%",
    borderLeftColor: Colors.dark.border_dark_gr,
    borderLeftWidth: 5
  },
  pelak_number_text: {
    fontFamily: "Shabnam-Bold",
    ...getRTLStyle(),
    fontSize: 20
  },
  pelak_city_text: {
    fontFamily: "Shabnam-Bold",
    ...getRTLStyle(),
    fontSize: 20,
    top: -4
  },
  kilometer_text: {
    width: "80%",
    justifyContent: "center",
    alignItems: "center"
  },
  kilometer_text_title: {
    fontFamily: "Shabnam-Bold",
    fontSize: 14
  },
  kilometer_text_num: {
    fontFamily: "Shabnam-Bold",
    fontSize: 20
  },
  status_title: {
    fontFamily: "Shabnam-Bold",
    fontSize: 13
  },
  status_des: {
    fontFamily: "Shabnam",
    fontSize: 13
  },
  model: {
    fontFamily: "Shabnam-Bold",
    fontSize: 16
  },
  image_machine: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 500,
    justifyContent: "center",
    alignItems: "center",
    top: -30,
    backgroundColor: Colors.dark.background,
    right: 10,
    zIndex: 1,
    ...getShadowStyle()
  }
});
