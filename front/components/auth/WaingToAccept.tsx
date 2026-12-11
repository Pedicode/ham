import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { Image, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import Label from "../Label";
import Footer from "./Footer";
import Header from "./Header";

type Props = {
  style?: StyleProp<ViewStyle>;
};

const WaingToAccept = ({ style }: Props) => {
  return (
    <View style={[styles.container, style]}>
      <Header
        title={`${TextContain.auth.login.title}-${TextContain.auth.login.hydroalvandemarkazi}`}
        sub_title={TextContain.auth.login.sub_title}
      />
      <View
        style={{
          flex: 2,
          justifyContent: "center",
          paddingHorizontal: 30,
          alignItems: "center"
        }}
      >
        <Image
          source={require("@/assets/images/sucessreg.png")}
          style={{ width: 150, height: 150, resizeMode: "contain", top: 20 }}
        />
        <Label lable={" ثبت‌ نام با موفقیت انجام شد!"} type="caption" />
        <Label
          lable={`
ممنون که به جمع ما پیوستید!
جهت تایید حساب کاربری لطفا با شماره زیر تماس بگیرید.
          `}
          type="subheader"
          stl={{ top: -20 }}
        />
        <Label lable={`کارشناس مربوطه `} type="subheader" stl={{ top: -40 }} />
        <Label lable={` ۰۹۱۹۰۵۳۸۷۸۰`} type="caption" stl={{ top: -40 }} />
      </View>

      <Footer animIndex={900} />
    </View>
  );
};

export default WaingToAccept;

const styles = StyleSheet.create({
  container: {
    height: 500,

    backgroundColor: Colors.dark.text_with,
    borderColor: Colors.dark.link,
    ...getShadowStyle(),
    borderBottomRightRadius: 120,
    borderTopRightRadius: 80,
    borderTopLeftRadius: 10,
    borderRightWidth: 4,
    borderStyle: "dashed",
    borderCurve: "continuous",
    paddingVertical: 40,
    paddingHorizontal: 30,
    overflow: "hidden",
    zIndex: 2,
    justifyContent: "center",
    alignItems: "center"
  }
});
