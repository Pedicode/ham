import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import React, { useEffect } from "react";
import Label from "../Label";
import { TextContain } from "@/constants/TextContain";
import Colors from "@/constants/Colors";
import { getLTRStyle, getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";

type Props = {
  code: Array<string>;
  done: () => void;
};

const CodeLogin = ({ code, done }: Props) => {
  useEffect(() => {
    code.length === 7 && Keyboard.dismiss();
  }, [code]);
  return (
    <View style={{ gap: 10 }}>
      <Label type="subheader" lable={TextContain.auth.login.des_code} />
      <Pressable style={styles.container} onPress={done}>
        {Array.from("1234567")
          .fill("")
          .map((_, index) => {
            return (
              <View key={`key_${index}`} style={styles.input}>
                <Label type="button" lable={code[index] ? code[index] : ""} />
              </View>
            );
          })}
      </Pressable>
    </View>
  );
};

export default CodeLogin;

const styles = StyleSheet.create({
  container: {
    flexDirection: Platform.OS === "web" ? "row-reverse" : "row",
    justifyContent: "space-around",
    ...getLTRStyle(),
    width: "100%"
  },
  input: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 0.2,
    backgroundColor: Colors.dark.input_back,
    borderColor: Colors.dark.sub_title,
    ...getShadowStyle(),
    justifyContent: "center",
    alignItems: "center"
  },
  text: {
    textAlign: "center",
    color: Colors.dark.font_org,
    width: "100%",
    height: "100%",
    fontFamily: "Shabnam-Bold"
  }
});
