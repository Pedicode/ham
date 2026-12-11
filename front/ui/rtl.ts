import { Platform } from "react-native";

export const getRTLStyle = () => {
  return Platform.OS === "web"
    ? ({ writingDirection: "rtl" } as any) // Type casting
    : ({ direction: "rtl" } as any); // Type casting
};

export const getLTRStyle = () => {
  return Platform.OS === "web"
    ? ({ writingDirection: "rtl" } as any) // Type casting
    : ({ direction: "ltr" } as any); // Type casting
};
