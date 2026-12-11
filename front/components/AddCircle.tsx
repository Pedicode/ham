import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import {
  Image,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";

type Props = {
  presssHandler: () => void;
  style?: StyleProp<ViewStyle>;
};

const AddCircle = ({ presssHandler, style }: Props) => {
  return (
    <View style={[styles.border, style]}>
      <TouchableOpacity style={styles.add} onPress={presssHandler}>
        <Image
          source={require("@/assets/images/ads.png")}
          style={styles.image}
        />
      </TouchableOpacity>
    </View>
  );
};

export default AddCircle;

const styles = StyleSheet.create({
  add: {
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: Colors.dark.header,
    justifyContent: "center",
    alignItems: "center"
  },
  border: {
    ...getShadowStyle(),
    width: 80,
    height: 80,
    backgroundColor: Colors.dark.circle_border,
    position: "absolute",
    bottom: 30,
    left: 30,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 99
  },
  image: {
    width: 64,
    height: 64
  }
});
