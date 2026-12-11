import { setDrawert } from "@/redux/slices/drawer.slice";
import { RootState } from "@/redux/store";
import { getShadowStyle } from "@/ui/shadow";
import React, { useEffect } from "react";
import { Pressable, StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";

const RightDrawer = () => {
  const translateX = useSharedValue(250);
  const { content, isOpen } = useSelector((state: RootState) => state.drawer);
  const dispatch = useDispatch();

  const myAfterAnimationFunction = () => {
    dispatch(setDrawert({ isOpen: false, content: "" }));
  };

  const close = () => {
    translateX.value = withTiming(250, {}, (isFinished) => {
      if (isFinished) {
        runOnJS(myAfterAnimationFunction)();
      }
    });
  };

  const openDrawer = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: translateX.value
        }
      ]
    };
  });

  useEffect(() => {
    if (isOpen) {
      translateX.value = withTiming(0);
    } else {
      translateX.value = withTiming(250, {}, (isFinished) => {
        if (isFinished) {
          runOnJS(myAfterAnimationFunction)();
        }
      });
    }
  }, [isOpen]); // ⚠️ dependency درست

  return (
    <View
      style={[
        styles.container,
        {
          width: useWindowDimensions().width,
          height: useWindowDimensions().height
        }
      ]}
    >
      <Pressable style={StyleSheet.absoluteFill} onPress={close} />
      <Animated.View style={[styles.drawer, openDrawer]}>
        {content}
      </Animated.View>
    </View>
  );
};

export default RightDrawer;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    zIndex: 1000
  },
  drawer: {
    width: 250,
    height: "100%",
    backgroundColor: "white",
    position: "absolute",
    right: 0,
    top: 0,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    ...getShadowStyle()
  }
});
