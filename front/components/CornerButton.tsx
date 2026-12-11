import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import {
  Image,
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";
import Label from "./Label";

type Props = {
  image: any;
  title?: string;
  style?: StyleProp<ViewStyle>;
  styleText?: StyleProp<TextStyle>;
  justIcon?: boolean;
  onPress?: () => void;
  count?: number;
  shadow?: boolean;
};

const CornerButton = ({
  image,
  title,
  style,
  justIcon = false,
  onPress,
  styleText,
  shadow = true,
  count
}: Props) => {
  return (
    <View>
      <TouchableOpacity
        style={[
          styles.container,
          style,
          { ...(shadow ? getShadowStyle() : {}) }
        ]}
        onPress={onPress}
        disabled={onPress ? false : true}
        activeOpacity={0.8} // Feedback on press
      >
        <Image
          source={image}
          style={{
            width: "100%",
            maxHeight: justIcon ? "100%" : "80%"
          }}
          resizeMode="contain"
        />
        {title && (
          <Label
            lable={title}
            type="caption"
            stl={[
              {
                textAlign: "center",
                maxWidth: "100%",
                fontSize: 12,
                direction: "rtl",
                lineHeight: 15
              },
              styleText
            ]}
          />
        )}
        {count ? (
          <View style={styles.countContainer}>
            <Label
              lable={count.toString()}
              type="button"
              stl={{ color: "#fff" }}
            />
          </View>
        ) : null}
      </TouchableOpacity>
    </View>
  );
};

export default CornerButton;

const styles = StyleSheet.create({
  container: {
    width: 110,
    maxWidth: 180,
    height: 110,
    aspectRatio: 1 / 1,
    maxHeight: 130,
    paddingHorizontal: 5,
    paddingVertical: 10,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 18,
    borderColor: Colors.dark.back_strong_gray,
    // justifyContent: "center",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "space-between"

    // Uncomment and ensure compatibility if shadow is needed
  },
  countContainer: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: Colors.dark.error,
    borderRadius: 100, // دایره
    minWidth: 30, // حداقل قطر دایره
    height: 30, // ارتفاع = عرض
    paddingHorizontal: 6, // کمی فضای اضافی برای اعداد بیشتر
    alignItems: "center",
    justifyContent: "center"
  }
});
