import Label from "@/components/Label";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { RootState } from "@/redux/store";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import { useSelector } from "react-redux";
export default function Form() {
  const { content, descript, title } = useSelector(
    (state: RootState) => state.form
  );
  const close = () => {
    router.back();
  };

  return (
    <Animated.View
      style={styles.container}
      exiting={SlideInDown.duration(1000)}
    >
      {/* Dismiss modal when pressing outside */}

      <Pressable style={StyleSheet.absoluteFill} onPress={close} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
        keyboardVerticalOffset={10}
      >
        <Animated.View
          entering={SlideInDown.duration(500)}
          style={styles.form}
          exiting={SlideOutDown.duration(1000)}
        >
          <LinearGradient
            style={styles.form}
            colors={[Colors.dark.background, Colors.dark.back_strong_gray]}
            start={{ x: 0.7, y: 0.3 }} // Top
            end={{ x: -1, y: 4 }} // Bottom
          >
            <TouchableOpacity style={styles.close_icon} onPress={close}>
              <Icon
                name="close-circle-multiple"
                size={22}
                color={Colors.dark.title}
              />
            </TouchableOpacity>
            <View style={styles.header}>
              <Label
                lable={title}
                type="caption"
                stl={{ color: Colors.dark.title }}
              />
              {descript ? (
                <Label
                  lable={descript}
                  type="subheader"
                  stl={{ color: Colors.dark.title }}
                />
              ) : null}
            </View>
            <View
              style={{
                padding: 10,
                flexShrink: 1,
                width: "100%",
                height: "100%"
              }}
            >
              {content}
            </View>
          </LinearGradient>
        </Animated.View>
      </KeyboardAvoidingView>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10
  },
  form: {
    width: Size.mobile.form_width,
    maxHeight: Size.mobile.height - 100,
    borderRadius: 12,
    ...getShadowStyle(),
    overflow: "hidden"
  },
  header: {
    width: "100%",
    height: "auto",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Platform.OS === "web" ? 50 : 30,
    gap: 10
  },
  close_icon: {
    position: "absolute",
    top: 10,
    left: 10,
    zIndex: 99
  }
});
