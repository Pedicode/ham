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
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown
} from "react-native-reanimated";
import { useSelector } from "react-redux";
export default function SelectBox() {
  const { content, descript, title } = useSelector(
    (state: RootState) => state.selectBox
  );
  const close = () => {
    router.dismissAll();
  };

  return (
    <Animated.View
      style={styles.container}
      exiting={SlideInDown.duration(1000)}
    >
      {/* Dismiss modal when pressing outside */}

      <Pressable style={StyleSheet.absoluteFill} onPress={close} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={10}
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Animated.View
          entering={FadeIn.duration(500)}
          exiting={FadeOut.duration(500)}
          style={[styles.formContainer]}
        >
          <LinearGradient
            style={styles.form}
            colors={[Colors.dark.background, Colors.dark.back_strong_gray]}
            start={{ x: 0.7, y: 0.3 }} // Top
            end={{ x: -1, y: 4 }} // Bottom
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%"
              }}
            >
              <TouchableOpacity style={styles.close_icon} onPress={close}>
                <Icon
                  name="close-circle-multiple"
                  size={22}
                  color={Colors.dark.title}
                />
              </TouchableOpacity>
              <View
                style={{
                  alignItems: "flex-end",
                  paddingVertical: 10,
                  paddingHorizontal: 10
                }}
              >
                <Label lable={title} type="header" />
                {descript ? (
                  <Label
                    lable={descript}
                    type="subheader"
                    stl={{
                      color: Colors.dark.title,
                      textAlign: "left"
                    }}
                  />
                ) : null}
              </View>
            </View>

            <View
              style={{
                padding: 10,
                flexShrink: 1,
                width: "100%"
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
    paddingHorizontal: 20
  },
  formContainer: {
    width: Size.mobile.form_width,
    maxHeight: Size.mobile.height - 100,
    borderRadius: 12,
    ...getShadowStyle()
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
    paddingHorizontal: 10
  },
  close_icon: {
    top: 10,
    left: 10
  }
});
