import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";

type Props = {};

const AddNotesPanel = (props: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity>
        <Image
          source={require("@/assets/images/text_note.png")}
          style={styles.icon}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <TouchableOpacity>
        <Image
          source={require("@/assets/images/add_image.png")}
          style={styles.icon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

export default AddNotesPanel;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 70,
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    gap: 20,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20
  },
  icon: {
    width: 45,
    height: 45,
    ...getShadowStyle()
  }
});
