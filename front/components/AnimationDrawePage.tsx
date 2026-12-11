import { getShadowStyle } from "@/ui/shadow";
import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from "react-native-reanimated";

type Props = {
  children?: React.ReactNode;
  isOpen: boolean;
};

const AnimationDrawePage = ({ children, isOpen }: Props) => {
  const rotate = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withSpring(isOpen ? -250 : 0)
        }
      ]
    };
  });

  useEffect(() => {
    rotate.value = withTiming(isOpen ? 10 : 0); // مقدار عددی درجه
  }, [isOpen]);
  return (
    <Animated.View style={[styles.container, animStyle]}>
      {children}
    </Animated.View>
  );
};

export default AnimationDrawePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    ...getShadowStyle()
  }
});
