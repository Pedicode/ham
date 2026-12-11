import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { convertPersianNumbersToEnglish } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useEffect } from "react";
import {
  Keyboard,
  KeyboardTypeOptions,
  Platform,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle
} from "react-native";
import Label from "./Label";

type Props = {
  autoFocus?: boolean;
  value: any;
  valueState: React.Dispatch<React.SetStateAction<any>>;
  placeHolder: string;
  keyboardType?: KeyboardTypeOptions;
  iconName?: any;
  secureTextEntry?: boolean;
  errorType?: "empty" | "none";
  error_message?: string;
  maxLength?: number;
  minLength?: number;
  visable?: "none" | "flex";
  ref?: React.LegacyRef<TextInput>;
  readOnly?: boolean;
  autoCapitalize?: "characters" | "none" | "sentences" | "words";
  multiline?: boolean;
  selectTextOnFocus?: boolean;
  autoCorrect?: boolean;
  numberOfLines?: number;
  autoComplete?: TextInputProps["autoComplete"];
  textAlign?: "center" | "left" | "right" | undefined;
  date?: boolean;
  onSubmitEditing?: () => void;
  curency?: boolean;
  style?: StyleProp<ViewStyle>;
};

const Input = ({
  autoFocus,
  valueState,
  value,
  placeHolder,
  keyboardType,
  iconName,
  secureTextEntry = false,
  errorType,
  error_message,
  maxLength,
  minLength = 0,
  visable = "flex",
  ref,
  readOnly = false,
  multiline = false,
  curency = false,
  selectTextOnFocus = true,
  autoCorrect = true,
  autoCapitalize = "words",
  numberOfLines = 1,
  textAlign,
  style,
  autoComplete,
  onSubmitEditing = () => Keyboard.dismiss()
}: Props) => {
  // const [formattedValue, setFormattedValue] = useState(value);

  useEffect(() => {
    if (curency) {
      valueState(formatCurrency(value)); // Format when value changes
    } else {
      valueState(value); // No formatting needed
    }
  }, [value, curency]);

  return (
    <>
      {errorType === "empty" && error_message && (
        <Label lable={`${placeHolder} ${error_message}`} type="error" />
      )}
      <View
        style={[
          styles.container,
          {
            display: visable,
            height: multiline ? "auto" : Size.mobile.input.height
          },
          style
        ]}
      >
        {iconName && (
          <Icon name={iconName} size={24} color={Colors.dark.icon_input} />
        )}

        <TextInput //@ts-ignore
          style={[
            styles.input,
            Platform.OS === "web" && { outlineWidth: 0 },
            textAlign && { textAlign }
          ]}
          autoFocus={autoFocus}
          ref={ref}
          focusable={false}
          autoComplete={autoComplete}
          value={value}
          onChangeText={(text) => {
            if (curency) {
              const formattedText = formatCurrency(text);
              valueState(
                value instanceof Number
                  ? +convertPersianNumbersToEnglish(formattedText)
                  : convertPersianNumbersToEnglish(formattedText)
              );
            } else {
              valueState(
                value instanceof Number
                  ? +convertPersianNumbersToEnglish(text)
                  : convertPersianNumbersToEnglish(text)
              );
            }
          }}
          placeholderTextColor={Colors.dark.placeholder}
          placeholder={placeHolder}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          maxLength={maxLength}
          submitBehavior="submit"
          onSubmitEditing={onSubmitEditing}
          readOnly={readOnly}
          autoCapitalize={autoCapitalize}
          selectTextOnFocus={selectTextOnFocus}
          multiline={multiline}
          numberOfLines={numberOfLines}
          autoCorrect={autoCorrect}
          textAlign={textAlign}
        />
      </View>
    </>
  );
};

export default Input;

const formatCurrency = (value: string) => {
  const numericValue = value.toString().replace(/[^0-9]/g, "");
  return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
const styles = StyleSheet.create({
  container: {
    height: Size.mobile.input.height,
    borderRadius: 8,
    backgroundColor: Colors.dark.input_back,
    ...getShadowStyle(),
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.dark.bordr_or,
    borderStyle: "dashed",
    flexDirection: "row-reverse",
    paddingHorizontal: 10,
    alignItems: "center"
  },
  input: {
    fontFamily: "Shabnam",
    paddingVertical: 5,
    paddingHorizontal: 10,
    fontSize: 14,
    color: Colors.dark.title,
    height: "95%",
    width: "97%",
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    ...getRTLStyle()
  }
});
