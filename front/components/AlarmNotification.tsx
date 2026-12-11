import Colors from "@/constants/Colors";
import {
  INotification,
  setClearNotification
} from "@/redux/slices/notification.slice";
import { RootState } from "@/redux/store";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/FontAwesome6";
import React, { useEffect } from "react";
import { Dimensions, Platform, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  SlideInUp,
  SlideOutUp
} from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
import Label from "./Label";
interface Props {}

const AlarmNotification = (props: Props) => {
  const notification: INotification = useSelector(
    (state: RootState) => state.notification
  );
  const dispatch = useDispatch();
  useEffect(() => {
    const gone = setTimeout(() => {
      dispatch(setClearNotification());
    }, 6000);

    return () => {
      clearTimeout(gone);
    };
  }, []);
  return (
    <Animated.View
      entering={SlideInUp.duration(1000).easing(Easing.ease)}
      exiting={SlideOutUp.duration(500).easing(Easing.ease)}
      style={[styles.container, { borderRightColor: notification.color }]}
    >
      <Icon name={notification.icon} size={24} color={notification.color} />
      <View style={{ direction: "rtl" }}>
        <Label
          lable={notification.title}
          type="caption"
          stl={{ color: Colors.dark.width_title, fontSize: 13 }}
        />
        <Label
          lable={notification.description}
          type="subheader"
          stl={{
            maxWidth:
              Platform.OS === "web" ? 700 : Dimensions.get("window").width - 100
          }}
        />
      </View>
    </Animated.View>
  );
};

export default AlarmNotification;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 10,
    borderRadius: 5,
    backgroundColor: Colors.dark.error_back,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRightWidth: 20,
    borderRightColor: Colors.dark.bordr_or,
    position: "absolute",
    top: 70,
    right: 10,
    zIndex: 999999,
    flexDirection: "row-reverse",
    gap: 5,

    ...getShadowStyle()
  }
});
