import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { convertPersianNumbersToEnglish } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import Label from "./Label";

type Props = {
  setPelack: React.Dispatch<React.SetStateAction<string[]>>;
  pelak?: string[];
  label?: string;
  type?: "header" | "subheader" | "body" | "caption" | "button" | "error";
};

const Pelack = ({
  setPelack,
  pelak,
  label = "*پلاک",
  type = "caption"
}: Props) => {
  const inputRef1 = useRef<TextInput>(null);
  const inputRef2 = useRef<TextInput>(null);
  const inputRef3 = useRef<TextInput>(null);
  const inputRef4 = useRef<TextInput>(null);
  const [inputValues, setInputValues] = useState({
    input1: pelak ? convertPersianNumbersToEnglish(pelak[0]) : "",
    input2: pelak ? convertPersianNumbersToEnglish(pelak[1]) : "",
    input3: pelak ? convertPersianNumbersToEnglish(pelak[2]) : "",
    input4: pelak ? convertPersianNumbersToEnglish(pelak[3]) : ""
  });

  const handleTextChange =
    (
      key: keyof typeof inputValues,
      maxLength: number,
      nextInput?: React.RefObject<TextInput | null>
    ) =>
    (text: string) => {
      setInputValues((prev) => ({
        ...prev,
        [key]: text
      }));

      // Automatically focus on the next TextInput
      if (text.length === maxLength && nextInput) {
        nextInput.current?.focus();
      }
    };
  useEffect(() => {
    setPelack(() => [
      convertPersianNumbersToEnglish(inputValues.input1),
      convertPersianNumbersToEnglish(inputValues.input2),
      convertPersianNumbersToEnglish(inputValues.input3),
      convertPersianNumbersToEnglish(inputValues.input4)
    ]);
  }, [inputValues]);

  return (
    <View style={{ ...getRTLStyle(), gap: 5 }}>
      <Label lable={label} type={type} />
      <View style={styles.container}>
        <View
          style={{
            ...(Platform.OS === "web" && { width: "20%" }),
            borderLeftColor: "#fff",
            borderLeftWidth: 2
          }}
        >
          <Text style={styles.iran}>ایران</Text>
          <TextInput
            style={[styles.input, { width: "100%", marginTop: -5 }]}
            maxLength={2}
            value={inputValues.input4}
            ref={inputRef4}
            onChangeText={handleTextChange("input4", 2)}
            placeholder="00"
            keyboardType="decimal-pad"
            placeholderTextColor={Colors.dark.sub_title}
          />
        </View>
        <TextInput
          style={styles.input}
          value={inputValues.input3}
          maxLength={3}
          ref={inputRef3}
          onChangeText={handleTextChange("input3", 3, inputRef4)}
          placeholder="000"
          keyboardType="decimal-pad"
          placeholderTextColor={Colors.dark.sub_title}
        />
        <TextInput
          style={styles.input}
          value={inputValues.input2}
          maxLength={1}
          ref={inputRef2}
          onChangeText={handleTextChange("input2", 1, inputRef3)}
          placeholder="حرف"
          keyboardType="default"
          placeholderTextColor={Colors.dark.sub_title}
        />
        <TextInput
          style={styles.input}
          value={inputValues.input1}
          ref={inputRef1}
          onChangeText={handleTextChange("input1", 2, inputRef2)}
          maxLength={2}
          placeholder="00"
          keyboardType="decimal-pad"
          placeholderTextColor={Colors.dark.sub_title}
        />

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

export default Pelack;

const styles = StyleSheet.create({
  container: {
    height: Size.mobile.input.height,
    borderRadius: 8,
    backgroundColor: Colors.dark.input_back,
    ...getShadowStyle(),

    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.dark.bordr_or,
    borderStyle: "dashed"
  },
  flag: {
    width: "10%",
    backgroundColor: "#00339B",
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    justifyContent: "space-between",
    alignItems: "center"
  },
  iran: {
    color: "#fff",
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
    color: "#fff",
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
    color: "#fff",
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
    fontSize: 8,

    textAlign: "center",
    marginTop: 3
  }
};
