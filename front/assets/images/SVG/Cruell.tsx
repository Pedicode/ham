import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { Image, StyleProp, StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";

type Props = {
  image: string;
  color?: string;
  style?: StyleProp<any>;
};

const Cruell = ({ image, color = "#EDEDED", style }: Props) => {
  return (
    <View style={[styles.container, style]}>
      <Svg width="135" height="71" viewBox="0 0 135 71" fill="none">
        <Path
          d="M128.15 61.6885C160.594 63.8833 67.2544 71.0001 67.2544 71.0001C67.2544 71.0001 -16.8622 66.146 6.35887 61.6884C29.5799 57.2307 2.5088 -0.955239 67.2544 0.0224354C132 1.00011 95.7056 59.4936 128.15 61.6885Z"
          fill={color}
        />
      </Svg>
      <View style={styles.circle}>
        {image === "admin" ? (
          <Image
            source={require("@/assets/images/admin.jpeg")}
            style={styles.image}
            resizeMode="contain"
          />
        ) : (
          <Image
            source={{ uri: image }}
            style={styles.image}
            resizeMode="contain"
          />
        )}
      </View>
    </View>
  );
};

export default Cruell;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 30,
    bottom: -9,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 500,
    backgroundColor: "#BB8000",
    position: "absolute",
    left: 25,
    top: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 500,
    ...getShadowStyle(),
  },
});
