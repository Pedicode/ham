import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import {
  Image,
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle
} from "react-native";

type Props = {
  pelack: string[];
  style?: StyleProp<ViewStyle>;
  styleContainer?: StyleProp<ViewStyle>;
};

const ShowPelack = ({ pelack, style, styleContainer }: Props) => {
  return (
    <View
      style={[
        {
          ...getRTLStyle(),
          gap: 5,
          width: "100%",
          justifyContent: "center"
        },
        styleContainer
      ]}
    >
      <View style={[styles.container, style]}>
        <View
          style={{
            ...(Platform.OS === "web" ? { width: "20%" } : { width: "25%" }),
            borderLeftColor: Colors.dark.back_strong_gray,
            borderLeftWidth: 2,
            height: Size.mobile.input.height
          }}
        >
          <Text style={[styles.iran, { color: "black" }]}>ایران</Text>
          <Text style={[styles.input, { width: "100%", marginTop: -8 }]}>
            {pelack[3]}
          </Text>
        </View>
        <Text style={styles.input}>{pelack[2]}</Text>
        <Text style={styles.input}>{pelack[1]}</Text>
        <Text style={styles.input}>{pelack[0]}</Text>

        <View style={styles.flag}>
          <Image
            source={require("../assets/images/felag_iran.png")}
            style={{ top: 5 }}
          />
          <Text style={styles.iran}>I.R {"\n"} IRAN</Text>
        </View>
      </View>
    </View>
  );
};

export default ShowPelack;

const styles = StyleSheet.create({
  container: {
    maxWidth: 300,
    width: "100%",
    height: Size.mobile.input.height,
    borderRadius: 8,
    backgroundColor: Colors.dark.input_back,
    ...getShadowStyle(),
    flexDirection: "row",
    justifyContent: "space-between",

    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.dark.bordr_or,
    borderStyle: "dashed",
    top: -10,
    alignItems: "center"
  },
  flag: {
    width: "15%",
    backgroundColor: "#00339B",
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    justifyContent: "space-between",
    alignItems: "center",
    height: Size.mobile.input.height
  },
  iran: {
    color: "white",
    fontSize: 10,
    textAlign: "center",
    marginTop: 3,
    fontFamily: "Shabnam-Bold"
  },
  input: {
    fontSize: 16,
    fontFamily: "Shabnam-Bold",

    padding: 10,
    ...(Platform.OS === "web" && { width: "20%" }),
    textAlign: "center",
    ...(Platform.OS === "web" ? { outlineWidth: 0 } : {})
  }
});
const pickerStyles = {
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 4,

    fontFamily: "Shabnam-Bold",
    paddingRight: 30 // to ensure the text is not hidden
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 4,

    fontFamily: "Shabnam-Bold",
    paddingRight: 30 // to ensure the text is not hidden
  },
  inputWeb: {
    fontSize: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 4,
    color: "black",
    fontFamily: "Shabnam-Bold"
  },
  iran: {
    color: "white",
    fontSize: 7,
    textAlign: "center",
    marginTop: 3
  }
};
