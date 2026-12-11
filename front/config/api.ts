import { Platform } from "react-native";

export const API =
  Platform.OS === "web"
    ? process.env.EXPO_PUBLIC_WEB_URI_SERVER
    : process.env.EXPO_PUBLIC_URI_SERVER;
export const SOKECT_API = process.env.EXPO_PUBLIC_SOCKET_API;
