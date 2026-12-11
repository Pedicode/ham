import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { getShadowStyle } from "@/ui/shadow";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  Easing,
  FadeInLeft,
  FadeInUp,
  SlideInLeft,
} from "react-native-reanimated";

type Props = {
  title: string;
  sub_title: string;
  titleBack: string;
  row: "row" | "column" | "row-reverse" | "column-reverse" | undefined;
  width_item: number;
  image: any;
  shared?: string;
};

const UserRegHeader = ({
  sub_title,
  title,
  titleBack,
  row,
  width_item,
  image,
  shared,
}: Props) => {
  const goBack = () => {
    router.back();
  };
  return (
    <View
      style={[
        styles.container,
        {
          flexDirection: row,
          ...(Platform.OS === "web"
            ? { writingDirection: row === "row" ? "rtl" : "ltr" }
            : {
                direction: row === "row" ? "rtl" : "ltr",
              }),
        },
      ]}
    >
      <View style={[{ flexDirection: row, width: width_item, gap: 5 }]}>
        <Animated.View
          entering={SlideInLeft.duration(500).easing(Easing.ease)}
          style={styles.circle}
        >
          <Animated.Image
            source={image}
            style={styles.image}
            sharedTransitionTag={shared}
            resizeMode={"contain"}
          />
        </Animated.View>

        <View
          style={{
            width: width_item,
            ...(Platform.OS === "web"
              ? { writingDirection: "rtl" }
              : { direction: "rtl" }),
            flexDirection: "row",
            top: 10,
            right: 80,
          }}
        >
          <Animated.Text
            entering={FadeInUp.duration(300).easing(Easing.ease)}
            style={styles.sub_title}
            numberOfLines={2}
          >
            {sub_title}
          </Animated.Text>
          <Animated.Text
            entering={FadeInUp.duration(200).easing(Easing.ease)}
            style={styles.title}
          >
            {title}
          </Animated.Text>
        </View>
      </View>
      <View
        style={{
          width: width_item,
          alignItems: "flex-start",
          paddingHorizontal: 20,
          direction: "ltr",
        }}
      >
        <TouchableOpacity
          style={{
            flexDirection: row,
            justifyContent: "center",
            alignItems: "center",
            direction: row === "row" ? "rtl" : "ltr",
          }}
          onPress={goBack}
        >
          <Animated.Text
            entering={FadeInLeft.duration(450).easing(Easing.ease)}
            style={styles.back}
          >
            {titleBack}
          </Animated.Text>
          <Animated.View
            entering={FadeInLeft.duration(400).easing(Easing.ease)}
          >
            <Ionicons
              name="chevron-back"
              size={Size.mobile.icon.back}
              color={Colors.dark.background}
            />
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UserRegHeader;

const styles = StyleSheet.create({
  image: {
    width: 40,
    height: 40,
    position: "relative",
  },
  circle: {
    position: "absolute",
    backgroundColor: Colors.dark.background,
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    top: 10,
    borderWidth: 4,
    borderColor: Colors.dark.button_border,
    ...getShadowStyle(),
    right: 10,
  },
  container: {
    width: "100%",
    flexDirection: "row",
    paddingHorizontal: 10,
    justifyContent: "space-between",
    alignItems: "center",
    height: 70,
    backgroundColor: Colors.dark.header,
    position: "relative",
    borderBottomWidth: 4,
    borderColor: Colors.dark.button_border,
    ...getShadowStyle(),
  },
  title: {
    fontSize: Size.mobile.font.title,
    fontFamily: "Shabnam-Bold",
    top: -10,
    color: Colors.dark.background,
  },
  sub_title: {
    fontFamily: "Shabnam-Bold",
    fontSize: Size.mobile.font.subtitle,
    color: Colors.dark.background,
    top: -10,
  },
  back: {
    fontFamily: "Shabnam-Bold",
    fontSize: Size.mobile.font.back,
    color: Colors.dark.background,
  },
});
