import Colors from "@/constants/Colors";
import { getRTLStyle } from "@/ui/rtl";
import React from "react";
import {
  Image,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle
} from "react-native";
import Label from "./Label";

type Props = {
  children?: React.ReactNode;
  lable: string;
  labelleft?: string;
  risghtIcon?: any;
  TextStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  labelLeftTyp?:
    | "header"
    | "subheader"
    | "body"
    | "caption"
    | "button"
    | "error";
};

const GroupBox = ({
  children,
  lable,
  TextStyle,
  labelleft,
  risghtIcon,
  style,
  labelLeftTyp = "caption"
}: Props) => {
  return (
    <View style={[styles.containers, style]}>
      <View
        style={{
          flexDirection: "row",
          ...getRTLStyle(),
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <View
          style={{
            flexDirection: "row-reverse",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Label
            lable={lable}
            type="caption"
            stl={[
              {
                opacity: 0.8
              },
              TextStyle
            ]}
          />
          {risghtIcon ? (
            <Image source={risghtIcon} style={{ width: 32, height: 32 }} />
          ) : null}
        </View>

        {labelleft ? (
          <Label
            lable={labelleft}
            type={labelLeftTyp}
            stl={[
              {
                color: Colors.dark.title,
                opacity: 0.5
              },
              TextStyle
            ]}
          />
        ) : null}
      </View>
      {children}
    </View>
  );
};

export default GroupBox;

const styles = StyleSheet.create({
  containers: {
    gap: 10,
    paddingVertical: 1,
    paddingHorizontal: 10
  }
});
