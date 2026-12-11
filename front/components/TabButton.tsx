import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { RootState } from "@/redux/store";
import { getShadowStyle } from "@/ui/shadow";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  withSpring
} from "react-native-reanimated";
import { useSelector } from "react-redux";
import Label from "./Label";
interface Prop {
  baget?: any;
}
const TouchableOpacityAnim = Animated.createAnimatedComponent(TouchableOpacity);
const CustomTabBar: React.FC<BottomTabBarProps & Prop> = ({
  state,
  descriptors,
  navigation,
  baget
}) => {
  const ITEM = Size.mobile.width_footer / state.routes.length;

  const { item, type } = useSelector(
    (state: RootState) => state.bootomBagetslice
  );
  const HANDLE_SIZE = 135 / 2;
  const { width } = useWindowDimensions();
  const [currentIndex, setCurrentIndex] = useState(state.index);

  const handleStyle = useAnimatedStyle(() => {
    const routeCount = state.routes.length;
    if (routeCount < 2) {
      return {
        transform: [{ translateX: withSpring(0) }]
      };
    }
    const outputRange = Array.from({ length: routeCount }, (_, i) => {
      return ((currentIndex + i + 1) * ITEM) / 2 - HANDLE_SIZE;
    });
    const inputRange = Array.from({ length: routeCount }, (_, i) => i);
    const moveHandle = interpolate(
      currentIndex,
      inputRange,
      outputRange,
      Extrapolation.CLAMP
    );

    return {
      transform: [{ translateX: withSpring(moveHandle) }]
    };
  });

  useEffect(() => {
    setCurrentIndex(() => state.index);
  }, [state.index]);
  return (
    <View style={[styles.tabBar, { width }]}>
      <LinearGradient
        colors={["#FFD883", Colors.dark.header]}
        start={{ x: -1, y: 1 }}
        style={[styles.warp]}
      >
        <Animated.View style={[styles.handle, handleStyle]}>
          <Image source={require("../assets/images/down.png")} />
        </Animated.View>
        <View style={styles.c1} />
        <View style={styles.c2} />
        <View style={styles.c3} />
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const bahget = baget
            ? baget.find((item: any) => item.name === route.name)
            : {};

          const label =
            options.title !== undefined ? options.title : route.name;
          const isFocused = state.index === index;

          const itemAnimStyle = useAnimatedStyle(() => {
            return {
              transform: [
                {
                  translateY: withSpring(isFocused ? -30 : 0, {
                    duration: 1000
                  })
                }
              ]
            };
          });
          const imgAnimStls = useAnimatedStyle(() => {
            return {
              width: withSpring(isFocused ? 60 : 37, { damping: 200 }),
              height: withSpring(isFocused ? 60 : 37, { damping: 200 })
            };
          });
          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true
            });
            if (!isFocused && !event.defaultPrevented) {
              // setCurrentIndex(() => index);

              navigation.navigate(route.name);
            }
          };

          const nameRoute = route.name.split("/");
          const iconName = nameRoute.includes("index")
            ? require("../assets/images/mycar.png")
            : nameRoute.includes("repair") || nameRoute.includes("repairs")
            ? require("../assets/images/repairment.png")
            : nameRoute.includes("technicians") ||
              nameRoute.includes("technecianpage")
            ? require("../assets/images/title_icon_auth.png")
            : nameRoute.includes("request")
            ? require("../assets/images/req_repair.png")
            : nameRoute.includes("alarms")
            ? require("../assets/images/aralm.png")
            : nameRoute.includes("reports")
            ? require("../assets/images/dashboard.png")
            : nameRoute.includes("dashboard")
            ? require("../assets/images/dash.png")
            : nameRoute.includes("repairment")
            ? require("../assets/images/repairment.png")
            : nameRoute.includes("archive")
            ? require("../assets/images/archive.png")
            : nameRoute.includes("doing")
            ? require("../assets/images/washing.png")
            : nameRoute.includes("done")
            ? require("../assets/images/accept.png")
            : nameRoute.includes("doingchangeoil")
            ? require("../assets/images/oil-change.png")
            : nameRoute.includes("machines")
            ? require("../assets/images/new_car.png")
            : nameRoute.includes("drivers")
            ? require("../assets/images/add_driver.png")
            : nameRoute.includes("units")
            ? require("../assets/images/organ_icon.png")
            : nameRoute.includes("customers")
            ? require("../assets/images/customer.png")
            : nameRoute.includes("setting")
            ? require("../assets/images/repair.png")
            : nameRoute.includes("employment")
            ? require("../assets/images/employment.png")
            : nameRoute.includes("daily")
            ? require("../assets/images/daily.png")
            : nameRoute.includes("today")
            ? require("../assets/images/task.png")
            : nameRoute.includes("fullowup")
            ? require("../assets/images/fullowup.png")
            : nameRoute.includes("closedtask")
            ? require("../assets/images/fullowup.png")
            : nameRoute.includes("taskmanager") ||
              nameRoute.includes("employetask")
            ? require("../assets/images/task.png")
            : nameRoute.includes("reportemploye") ||
              nameRoute.includes("emplyereport")
            ? require("../assets/images/reportemploye.png")
            : null;
          return (
            <TouchableOpacityAnim
              key={index}
              onPress={onPress}
              style={[styles.tabItem, { width: ITEM }, itemAnimStyle]}
            >
              <Animated.Image
                source={iconName}
                style={imgAnimStls}
                resizeMode="contain"
              />

              <Label
                lable={label}
                type="caption"
                stl={{
                  color: isFocused ? Colors.dark.link : "#000",
                  fontSize: isFocused ? 11 : 10,
                  top: -5
                }}
              />
              {+bahget?.count > 0 ? (
                <View style={[styles.circle, { right: ITEM / 2.5 }]}>
                  <Label
                    lable={bahget.count}
                    type={"caption"}
                    stl={{ fontSize: 10, color: "#fff" }}
                  />
                </View>
              ) : null}
            </TouchableOpacityAnim>
          );
        })}
      </LinearGradient>
    </View>
  );
};

export default CustomTabBar;

const styles = StyleSheet.create({
  tabBar: {
    paddingHorizontal: 10,
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center"
    //
  },
  warp: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 100,
    borderBottomColor: Colors.dark.button_border,
    borderLeftColor: Colors.dark.button_border,
    borderRightColor: Colors.dark.button_border,
    borderRightWidth: 3,
    borderLeftWidth: 3,
    borderBottomWidth: 3,

    ...getShadowStyle()
  },
  tabItem: {
    position: "relative",
    alignItems: "center",
    zIndex: 3
  },
  label: {
    fontSize: 12,
    fontWeight: "600"
  },
  handle: {
    position: "absolute",
    zIndex: 2,
    top: -2
  },
  c1: {
    position: "absolute",
    right: -5,
    width: 30,
    height: 30,
    backgroundColor: Colors.dark.background,
    borderRadius: 30,
    borderLeftColor: Colors.dark.button_border,
    borderLeftWidth: 3,
    bottom: -5,
    transform: [{ rotate: "40deg" }]
  },
  c3: {
    position: "absolute",
    right: 150,
    width: 30,
    height: 30,
    backgroundColor: Colors.dark.background,
    borderRadius: 30,
    borderLeftColor: Colors.dark.button_border,
    borderLeftWidth: 3,
    bottom: -20,
    transform: [{ rotate: "40deg" }]
  },
  c2: {
    position: "absolute",
    left: -5,
    width: 30,
    height: 30,
    backgroundColor: Colors.dark.background,
    borderRadius: 30,
    borderRightColor: Colors.dark.button_border,
    borderRightWidth: 3,
    bottom: -5,
    transform: [{ rotate: "-40deg" }]
  },
  circle: {
    width: 15,
    height: 15,
    borderRadius: 300,
    backgroundColor: Colors.dark.error,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: -10,
    ...getShadowStyle()
  }
});
