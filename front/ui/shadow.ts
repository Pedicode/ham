import Colors from "@/constants/Colors";
import { Platform } from "react-native";

export const getShadowStyle = () => {
  if (Platform.OS === "web") {
    return {
      boxShadow: "0px 4px 6px rgba(70, 70, 70, 0.05)"
    };
  } else if (Platform.OS === "android") {
    return {
      elevation: 5
    };
  } else {
    return {
      shadowColor: Colors.dark.back_form_back,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 6
    };
  }
};
