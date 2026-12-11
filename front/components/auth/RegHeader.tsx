import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import Animated, {
  Easing,
  FadeInLeft,
  FadeInUp,
  SlideInRight
} from "react-native-reanimated";
import { Size } from "@/constants/Size";
import Colors from "@/constants/Colors";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";

type Props = {
  title: string;
  sub_title: string;
  titleBack: string;
  row: "row" | "column" | "row-reverse" | "column-reverse" | undefined;
  width_item: number;
  image: any;
  shared?: string;
};

const RegHeader = ({
  sub_title,
  title,
  titleBack,
  row,
  width_item,
  image,
  shared
}: Props) => {
  const goBack = () => {
    router.back();
  };
  return (
    <View
      style={[
        styles.container,
        { flexDirection: row, direction: row === "row" ? "rtl" : "ltr" }
      ]}
    >
      <View
        style={[
          {
            flexDirection: row,
            width: width_item,
            gap: 5
          }
        ]}
      >
        <Animated.Image
          source={image}
          style={styles.image}
          sharedTransitionTag={shared}
          resizeMode={"contain"}
        />

        <View
          style={{
            ...(Platform.OS === "web"
              ? { writingDirection: "rtl" }
              : { direction: "rtl" }),
            top: Platform.OS === "web" ? 10 : 0
          }}
        >
          <Animated.Text
            entering={FadeInUp.delay(200).easing(Easing.ease)}
            style={styles.title}
          >
            {title}
          </Animated.Text>
          <Animated.Text
            entering={FadeInUp.delay(300).easing(Easing.ease)}
            style={styles.sub_title}
            numberOfLines={1}
          >
            {sub_title}
          </Animated.Text>
        </View>
      </View>
      <View
        style={{
          width: width_item,
          alignItems: "flex-start",
          paddingHorizontal: 20,
          direction: "ltr"
        }}
      >
        <TouchableOpacity
          style={{
            flexDirection: row,
            justifyContent: "center",
            alignItems: "center",
            direction: row === "row" ? "rtl" : "ltr"
          }}
          onPress={goBack}
        >
          <Animated.Text
            entering={FadeInLeft.delay(450).easing(Easing.ease)}
            style={styles.back}
          >
            {titleBack}
          </Animated.Text>
          <Animated.View entering={FadeInLeft.delay(400).easing(Easing.ease)}>
            <Ionicons
              name="chevron-back"
              size={Size.mobile.icon.back}
              color={Colors.dark.icon_org}
            />
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RegHeader;

const styles = StyleSheet.create({
  image: {
    width: 90,
    height: 53,
    position: "relative"
  },
  container: {
    width: "100%",
    paddingHorizontal: 10,
    justifyContent: "space-between",
    alignItems: "center",
    height: 53,
    marginTop: Platform.OS === "web" ? 20 : 20
  },
  title: {
    fontSize: Size.mobile.font.title,
    fontFamily: "Shabnam-Bold",
    top: -10,
    color: Colors.dark.title
  },
  sub_title: {
    fontFamily: "Shabnam-Light",
    fontSize: Size.mobile.font.subtitle,
    color: Colors.dark.sub_title,
    top: -10
  },
  back: {
    fontFamily: "Shabnam-Light",
    fontSize: Size.mobile.font.back,
    color: Colors.dark.font_org
  }
});
