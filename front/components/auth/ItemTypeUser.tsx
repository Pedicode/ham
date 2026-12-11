import {
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import React from "react";
import Animated, {
  Easing,
  FadeInRight,
  SlideInDown,
  SlideInLeft,
  SlideInRight
} from "react-native-reanimated";
import Colors from "@/constants/Colors";
import Label from "../Label";
import { Size } from "@/constants/Size";
import { Href, router, Router } from "expo-router";
import { getShadowStyle } from "@/ui/shadow";

type Props = {
  image: any;
  title: string;
  description: string;
  index: number;
  path: Href;
  shared?: string;
};
const INITIOAL = 300;
const RANDOM_ANIMATION = (index: number) => [
  SlideInLeft.duration(INITIOAL * index).easing(Easing.ease),
  SlideInRight.duration(INITIOAL * index).easing(Easing.ease),
  SlideInDown.duration(INITIOAL * index).easing(Easing.ease)
];
const ItemTypeUser = ({
  image,
  description,
  title,
  index,
  path,
  shared
}: Props) => {
  const pressHander = () => {
    router.push(path);
  };
  return (
    <Animated.View
      entering={RANDOM_ANIMATION(index)[index - 1]}
      style={[styles.container, { flexDirection: "row", gap: 10 }]}
    >
      <TouchableOpacity
        style={{ flexDirection: "row", gap: 10 }}
        onPress={pressHander}
      >
        <Animated.Image
          entering={FadeInRight.duration(500 * index).easing(Easing.ease)}
          source={image}
          style={{ width: 80, height: 80 }}
          sharedTransitionTag={shared}
        />
        <View style={styles.item_container}>
          <Label
            lable={title}
            type="header"
            entering={SlideInDown.duration(600 * index).easing(Easing.ease)}
          />
          <Label
            lable={description}
            type="subheader"
            stl={{ width: Platform.OS === "web" ? "100%" : "80%" }}
            entering={SlideInDown.duration(700 * index).easing(Easing.ease)}
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default ItemTypeUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.back_strong_gray,
    paddingRight: Platform.OS === "web" ? 50 : 70,
    paddingLeft: Platform.OS === "web" ? 50 : 30,
    paddingVertical: 20,
    borderRadius: 20,
    borderBottomColor: Colors.dark.bordr_or,
    borderBottomWidth: 2,
    ...getShadowStyle(),
    justifyContent: "center",
    alignItems: "center"
  },
  item_container: {
    width: Platform.OS === "web" ? Size.mobile.auth.select_item : "100%",
    alignItems: "flex-start"
  }
});
