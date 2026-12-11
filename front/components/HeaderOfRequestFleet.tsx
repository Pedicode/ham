import Colors from "@/constants/Colors";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import Label from "./Label";
type Props = {
  sendHandler: () => void;
  cancelHandler: () => void;
  action: boolean;
  sendData?: string;
  titleOk: string;
  imageOk?: any;
  titleCancel: string;
};

const HeaderOfRequestFleet = ({
  cancelHandler,
  sendHandler,
  action,
  sendData,
  titleCancel,
  titleOk,
  imageOk = require("@/assets/images/send.png")
}: Props) => {
  const back = () => {
    router.back();
  };
  const { width } = useWindowDimensions();

  return (
    <SafeAreaView style={[styles.header, { width }]}>
      <TouchableOpacity
        style={{ flexDirection: "row", alignItems: "center" }}
        onPress={back}
      >
        <MaterialIcons
          name="keyboard-arrow-left"
          size={32}
          color={Colors.dark.sub_title}
        />
        <Label lable="برگشت" type="subheader" />
      </TouchableOpacity>
      {action ? (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 10,
            paddingVertical: 10,
            gap: 15
          }}
        >
          {titleCancel && (
            <TouchableOpacity
              style={{
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row-reverse",
                backgroundColor: Colors.dark.error,
                borderRadius: 18,
                gap: 5
              }}
              onPress={cancelHandler}
            >
              <Image
                source={require("@/assets/images/cancel.png")}
                style={styles.img}
                resizeMode="contain"
              />
              <Label
                lable={titleCancel}
                type="caption"
                stl={{ fontSize: 13, left: 15, color: "#fff" }}
              />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={sendHandler}
            style={{
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "row-reverse",
              backgroundColor: "#fff",
              borderRadius: 18,
              gap: 5
            }}
          >
            <Image source={imageOk} style={styles.img} resizeMode="contain" />
            <Label lable={titleOk} type="caption" stl={{ right: -4 }} />
          </TouchableOpacity>
        </View>
      ) : (
        sendData && (
          <Label
            lable={sendData}
            type="body"
            stl={{ textAlign: "right", paddingRight: 10 }}
          />
        )
      )}
    </SafeAreaView>
  );
};

export default HeaderOfRequestFleet;

const styles = StyleSheet.create({
  header: {
    zIndex: 99,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: "center"
  },
  img: {
    width: 32,
    height: 32
  }
});
