import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";

import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import { MaterialTopTabBarProps } from "@react-navigation/material-top-tabs";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming
} from "react-native-reanimated";
import Label from "./Label";
interface Prop {
  baget?: any;
}
const TouchableOpacityAnim = Animated.createAnimatedComponent(TouchableOpacity);
const CustomTopTab: React.FC<MaterialTopTabBarProps & Prop> = ({
  state,
  descriptors,
  navigation,
  baget
}) => {
  const { width } = useWindowDimensions();
  const ITEM = width / state.routes.length;
  const HANDLE_SIZE = 135 / 2;
  const [currentIndex, setCurrentIndex] = useState(state.index);

  const calcHandlePosition = (index: number) => {
    return (index + 0.5) * ITEM - HANDLE_SIZE;
  };

  const handleStyle = useAnimatedStyle(() => {
    const moveHandle = interpolate(
      currentIndex,
      state.routes.map((_, i) => i), // [0, 1, 2, ...]
      state.routes.map((_, i) => calcHandlePosition(i)),
      Extrapolation.CLAMP
    );
    return {
      transform: [{ translateX: withSpring(moveHandle) }]
    };
  });
  useEffect(() => {
    // useValuShared.value = state.index;
    setCurrentIndex(() => state.index);
  }, [state.index]);
  return (
    <LinearGradient
      colors={["#fff", Colors.dark.background]}
      start={{ x: 1, y: 1 }}
      style={[styles.tabBar, { width }]}
    >
      <Animated.View style={[styles.handle, handleStyle]}>
        <Image source={require("../assets/images/up.png")} />
      </Animated.View>

      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const bahget = baget
          ? baget.find((item: any) => item.name === route.name)
          : {};

        const label = options.title !== undefined ? options.title : route.name;
        const isFocused = state.index === index;
        const itemAnimStyle = useAnimatedStyle(() => {
          return {
            top: withDelay(300, withTiming(isFocused ? 30 : 0))
          };
        });
        const imgAnimStls = useAnimatedStyle(() => {
          return {
            transform: [
              { scale: withDelay(400, withTiming(isFocused ? 1.5 : 1)) }
            ]
          };
        });
        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };
        const nameRoute = route.name.split("/");
        const iconName = nameRoute.includes("repairing")
          ? require("../assets/images/repairing.png")
          : nameRoute.includes("dreleviry")
          ? require("../assets/images/delevired.png")
          : nameRoute.includes("drelevired")
          ? require("../assets/images/delevired.png")
          : nameRoute.includes("perepairing")
          ? require("../assets/images/prepering.png")
          : nameRoute.includes("events")
          ? require("../assets/images/request.png")
          : nameRoute.includes("checkup")
          ? require("../assets/images/checklist.png")
          : nameRoute.includes("repaired")
          ? require("../assets/images/delevired.png")
          : nameRoute.includes("dreleviryFleet")
          ? require("../assets/images/title_icon_auth.png")
          : nameRoute.includes("archive")
          ? require("../assets/images/archive.png")
          : nameRoute.includes("customers")
          ? require("../assets/images/customer.png")
          : nameRoute.includes("technecianpage")
          ? require("../assets/images/title_icon_auth.png")
          : nameRoute.includes("employe")
          ? require("../assets/images/candidate.png")
          : nameRoute.includes("tasks")
          ? require("../assets/images/task.png")
          : nameRoute.includes("workreport")
          ? require("../assets/images/workreport.png")
          : nameRoute.includes("daily") || nameRoute.includes("edaily")
          ? require("../assets/images/daily.png")
          : nameRoute.includes("today") || nameRoute.includes("etoday")
          ? require("../assets/images/task.png")
          : nameRoute.includes("fullowup") || nameRoute.includes("efullowup")
          ? require("../assets/images/fullowup.png")
          : nameRoute.includes("closedtask") ||
            nameRoute.includes("eclosedtask")
          ? require("../assets/images/closed.png")
          : nameRoute.includes("calendertask") ||
            nameRoute.includes("ecalendertask")
          ? require("../assets/images/calendertask.png")
          : nameRoute.includes("donotdonetask")
          ? require("../assets/images/donotdonetask.png")
          : null;
        return (
          <TouchableOpacityAnim
            key={index}
            onPress={onPress}
            style={[
              styles.tabItem,
              { width: ITEM, position: "relative" },
              itemAnimStyle,
              imgAnimStls
            ]}
          >
            <Animated.Image
              source={iconName}
              style={[styles.img]}
              resizeMode="contain"
            />

            <Label
              lable={label}
              type="caption"
              stl={{
                color: isFocused ? Colors.dark.title : Colors.dark.sub_title,
                fontSize: 11
              }}
            />
            {+bahget?.count > 0 ? (
              <View style={[styles.circle, { right: ITEM / 2 }]}>
                <Label
                  lable={bahget.count}
                  type={"caption"}
                  stl={{ fontSize: 9, color: "#fff" }}
                />
              </View>
            ) : null}
          </TouchableOpacityAnim>
        );
      })}
    </LinearGradient>
  );
};

export default CustomTopTab;

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    ...getShadowStyle(),
    height: 90,

    zIndex: 99999,
    paddingVertical: 5
  },
  tabItem: {
    alignItems: "center"
  },
  label: {
    fontSize: 12,
    fontWeight: "600"
  },
  handle: {
    position: "absolute",
    top: 30
  },
  img: {
    width: 37,
    height: 37
  },
  circle: {
    width: 15,
    height: 15,
    borderRadius: 300,

    backgroundColor: Colors.dark.error,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 20,
    ...getShadowStyle()
  }
});
