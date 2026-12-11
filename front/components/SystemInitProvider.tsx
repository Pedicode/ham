import { setCredentials } from "@/redux/slices/authSlice";
import { getProfileFromToken } from "@/services/getProfile";
import { registerForPushNotificationsAsync } from "@/services/notification";
import storageUtil from "@/ui/storage";
import { registerPushWeb } from "@/util/registerWebPush";
import { useRouter } from "expo-router";
import React, { ReactNode, useEffect, useState } from "react";
import { Platform } from "react-native";
import { useDispatch } from "react-redux";

type Props = {
  children: ReactNode;
};

const SystemInitProvider = ({ children }: Props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const token = await storageUtil.getItem("token");
      const refreshToken = await storageUtil.getItem("refreshToken");

      if (token && refreshToken) {
        dispatch(setCredentials({ accessToken: token, refreshToken }));
        // ثبت نوتیفیکیشن برای موبایل
        if (Platform.OS !== "web") {
          await registerForPushNotificationsAsync(dispatch);
        } // فقط برای وب
        if (Platform.OS === "web") {
          try {
            const profile = await getProfileFromToken(token); // 👈 باید از API بگیری
            if (profile?._id) {
              await registerPushWeb(profile._id);
            }
          } catch (e) {
            console.warn("Web push registration failed:", e);
          }
        }
      } else {
        router.replace("/(auth)");
      }

      setInitialized(true);
    };

    initAuth();
  }, []);

  if (!initialized) return null; // می‌تونی spinner بزاری

  return <>{children}</>;
};

export default SystemInitProvider;
