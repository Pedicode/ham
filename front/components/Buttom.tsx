import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import {
  ActivityIndicator,
  Image,
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  ViewStyle
} from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming
} from "react-native-reanimated";
import Label from "./Label";

type Props = {
  title: string;
  width?: "auto" | number | "100%" | "50%" | "45%";
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  onPress: () => void;
  loader?: boolean;
  disable?: boolean;
  image?: any;
};
const TouchableOpacityAnim = Animated.createAnimatedComponent(TouchableOpacity);
const Button = ({
  title,
  style,
  onPress,
  loader = false,
  image,
  disable,
  labelStyle,
  width = "100%"
}: Props) => {
  const animStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(loader ? 10 : width),
      height: withTiming(loader ? 40 : 54),
      borderRadius: loader ? 500 : 32
    };
  });
  return (
    <TouchableOpacityAnim
      style={[
        styles.btn,
        animStyle,
        style,
        {
          opacity: disable ? 0.1 : 1
        }
      ]}
      onPress={onPress}
      disabled={loader || disable}
    >
      {loader ? (
        <ActivityIndicator size={"large"} color={"white"} />
      ) : (
        <>
          {image && (
            <Image
              source={image}
              style={{ width: 30, height: 30 }}
              resizeMode="contain"
            />
          )}
          <Label
            type="button"
            lable={title}
            stl={[
              {
                color: "#fff"
              },
              labelStyle
            ]}
          />
        </>
      )}
    </TouchableOpacityAnim>
  );
};

export default Button;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.dark.button,
    outlineWidth: 4,
    outlineColor: Colors.dark.button_border,
    outlineStyle: "solid",
    height: 55,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    width: "auto",
    ...getShadowStyle()
  }
});
