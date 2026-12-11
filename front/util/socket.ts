// socket.ts
import { SOKECT_API } from "@/config/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

async function getToken(): Promise<string | null> {
  if (Platform.OS === "web") {
    const cookies = document.cookie.split("; ");
    const tokenCookie = cookies.find((cookie) => cookie.startsWith("token="));
    return tokenCookie ? tokenCookie.split("=")[1] : null;
  } else {
    return await AsyncStorage.getItem("token");
  }
}

export const getSocketInstance = async (): Promise<Socket> => {
  const token = await getToken();

  if (socket && socket.connected) {
    return socket;
  }

  if (socket) {
    socket.disconnect(); // تمیزکاری اگر قبلاً بوده ولی متصل نبوده
    socket = null;
  }

  socket = io(SOKECT_API, {
    transports: ["websocket"],
    auth: { token },
    withCredentials: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 2000
  });

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
