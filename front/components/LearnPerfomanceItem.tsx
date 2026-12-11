import Colors from "@/constants/Colors";
import { LCSOLVEProblem } from "@/interface/common.i";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Label from "./Label";

type Props = {
  items: LCSOLVEProblem;
};

const LearnPerfomanceItem = ({ items }: Props) => {
  const [collapsed, setCollapsed] = useState(true);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const [contentHeight, setContentHeight] = useState(0);

  const toggleCollapse = () => {
    Animated.timing(animatedHeight, {
      toValue: collapsed ? contentHeight : 0,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false
    }).start();

    setCollapsed(!collapsed);
  };

  return (
    <LinearGradient
      colors={[Colors.dark.repairin1, Colors.dark.back_blue]}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: 0 }}
      style={styles.item}
    >
      <TouchableOpacity
        onPress={toggleCollapse}
        style={{ flexDirection: "row", alignItems: "center" }}
      >
        <Icon
          name={collapsed ? "menu-up" : "menu-down"}
          size={32}
          color={collapsed ? Colors.dark.background : Colors.dark.active}
        />
        <Icon name="head-question" size={32} color={Colors.dark.header} />
        <Label
          lable={items.typeproblem}
          type="caption"
          stl={{ color: "#A1F4F7", marginLeft: 8 }}
        />
      </TouchableOpacity>

      {/* انیمیشن ارتفاع با maxHeight */}
      <Animated.View
        style={{
          height: animatedHeight,
          paddingVertical: 1,
          overflow: "hidden"
        }}
      >
        <View
          style={{ paddingHorizontal: 10, gap: 5, marginVertical: 10 }}
          onLayout={(event) => {
            const { height } = event.nativeEvent.layout;
            setContentHeight(() => height + 39); // ذخیره ارتفاع واقعی
          }}
        >
          <Label lable={"علت نقص"} type="caption" stl={{ color: "#fff" }} />
          {items.reasonProblem.map((item, index) => (
            <Label
              key={`reason_${index}`}
              lable={`${index + 1}) ${item}`}
              type="subheader"
              stl={{ fontSize: 16, color: Colors.dark.error_icon }}
            />
          ))}
          <Label
            lable={"راهکارهای رفع نقص"}
            type="caption"
            stl={{ color: "#fff" }}
          />
          {items.waysProblem.map((item, index) => (
            <Label
              key={`solution_${index}`}
              lable={`${index + 1}) ${item}`}
              type="subheader"
              stl={{ fontSize: 16, color: Colors.dark.success }}
            />
          ))}
        </View>
      </Animated.View>
    </LinearGradient>
  );
};

export default LearnPerfomanceItem;

const styles = StyleSheet.create({
  item: {
    width: "100%",
    marginVertical: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    ...getRTLStyle(),
    ...getShadowStyle()
  }
});
