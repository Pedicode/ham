import Cruell from "@/assets/images/SVG/Cruell";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";

import { setDrawert } from "@/redux/slices/drawer.slice";
import { RootState } from "@/redux/store";
import { router } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import DrawerContent from "./DrawerContent";
type Props = {
  name: string;
  username: string;
  setting: boolean;
  image: string | undefined;
  children?: React.ReactNode;
};
const HeaderUser = ({ name, username, image, children, setting }: Props) => {
  const { width } = useWindowDimensions();
  const dispatch = useDispatch();
  const { isOpen } = useSelector((state: RootState) => state.drawer);
  const draweHandler = () => {
    dispatch(
      setDrawert({
        isOpen: true,
        content: <DrawerContent />
      })
    );
  };

  return (
    <LinearGradient
      colors={["#BB8000", Colors.dark.header]}
      start={{ x: 1, y: 0 }}
      style={[styles.header, { width }]}
    >
      <View
        style={{
          flexDirection: "row",
          position: "absolute",
          bottom: 0,
          right: 10
        }}
      >
        <Text style={styles.m}>م</Text>
        <Text style={styles.ha}>ها</Text>
      </View>
      <View style={styles.menu}>
        <View
          style={{
            flexDirection: "row",
            gap: 10
          }}
        >
          <TouchableOpacity onPress={() => router.push("/chat")}>
            <Icon
              name="navigation-variant"
              color={Colors.dark.chart_back}
              size={Size.mobile.icon.header_main}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/alarm")}>
            <Icon
              name="alarm"
              color={Colors.dark.repairin1}
              size={Size.mobile.icon.header_main}
            />
          </TouchableOpacity>

          {children}
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            paddingHorizontal: 10
          }}
        >
          <TouchableOpacity onPress={draweHandler}>
            <Icon
              name="menu"
              color={Colors.dark.ifon_gray}
              size={Size.mobile.icon.header_main}
            />
          </TouchableOpacity>
        </View>
      </View>

      {image && !isOpen ? <Cruell image={image} /> : null}
    </LinearGradient>
  );
};

export default HeaderUser;

const styles = StyleSheet.create({
  header: {
    height: 100,

    backgroundColor: Colors.dark.header,

    zIndex: 99
  },
  text_header: {
    position: "absolute",
    bottom: 10,
    right: 160
    // ...getRTLStyle()
  },
  title: {
    fontFamily: "Shabnam-Bold",
    fontSize: 17,
    color: Colors.dark.font_gray
  },
  username: {
    fontFamily: "Shabnam",
    fontSize: 14,
    color: Colors.dark.font_gray,
    textAlign: "right"
  },
  menu: {
    position: "absolute",
    top: 10,
    width: "100%",
    paddingHorizontal: 10,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  ha: {
    fontFamily: "Shabnam-Bold",
    fontSize: 30,
    color: Colors.dark.ham
  },
  m: {
    fontFamily: "Shabnam-Bold",
    fontSize: 30,
    color: Colors.dark.ham,
    top: -18,
    right: -15
  }
});
