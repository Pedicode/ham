import Colors from "@/constants/Colors";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React, { useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Label from "./Label";

export interface IListMenu {
  title: string;
  onPress: () => void;
  icon: any;
}

type Props = {
  listItem: IListMenu[];
  icon: any;
};

const DropdownMenu = ({ listItem, icon }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const [currentIcon, setCurrentIcon] = useState(icon);
  const toggleDropdown = () => {
    const toValue = isOpen ? 0 : 1;
    setIsOpen(!isOpen);
    Animated.parallel([
      Animated.timing(animation, {
        toValue,
        duration: 250,
        useNativeDriver: false,
        easing: Easing.out(Easing.ease)
      }),
      Animated.timing(rotate, {
        toValue,
        duration: 300,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease)
      })
    ]).start();
  };

  const dropdownHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, listItem.length * 50]
  });

  const rotateAnim = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"]
  });

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity onPress={toggleDropdown} style={styles.triggerBtn}>
        <Animated.View style={{ transform: [{ rotate: rotateAnim }] }}>
          <FontAwesome6
            name={currentIcon}
            size={22}
            color={Colors.dark.icon_input}
          />
        </Animated.View>
      </TouchableOpacity>

      {isOpen && (
        <Pressable style={StyleSheet.absoluteFill} onPress={toggleDropdown}>
          <View />
        </Pressable>
      )}

      <Animated.View style={[styles.dropdown, { height: dropdownHeight }]}>
        {listItem.map((item, index) => (
          <TouchableOpacity
            key={`dd_${index}`}
            style={styles.item}
            onPress={() => {
              item.onPress();
              setCurrentIcon(() => item.icon);
              toggleDropdown();
            }}
          >
            <FontAwesome6
              name={item.icon}
              size={20}
              color={Colors.dark.icon_input}
              style={{ marginRight: 8 }}
            />
            <Label lable={item.title} type="subheader" />
          </TouchableOpacity>
        ))}
      </Animated.View>
    </View>
  );
};

export default DropdownMenu;
const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    zIndex: 10000,
    ...getRTLStyle()
  },
  triggerBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center"
  },
  dropdown: {
    position: "absolute",
    top: 45,
    right: 0,
    left: 100,
    width: 180,
    overflow: "hidden",
    backgroundColor: "#fff",
    borderRadius: 10,
    ...getShadowStyle()
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15
  }
});
