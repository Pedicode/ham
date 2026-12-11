import { convertTo24Hour } from "@/util/date";
import { NavigationContainerRef } from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import React, { createContext, ReactNode, useContext, useEffect } from "react";
import { Platform } from "react-native";

// 👇 Needed to allow notification to appear while app is foregrounded
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true
  })
});

interface NotificationContextType {
  sendNotification: (title: string, body?: string, navigateTo?: string) => void;
  sendNotificationSchajudel: (
    title: string,
    body?: string,
    navigateTo?: string,
    time?: string,
    type?: "daily" | "claender"
  ) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

// 👇 Provide this navigationRef from your app’s entry point
export const navigationRef = React.createRef<NavigationContainerRef<any>>();

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const getPermission = async () => {
      if (Platform.OS === "web") {
        if ("Notification" in window && Notification.permission !== "granted") {
          await Notification.requestPermission();
        }
      }

      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync(
          "myNotificationChannel",
          {
            name: "Default",
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: "#FF231F7C"
          }
        );
      }
    };

    getPermission();
  }, []);
  // 📌 هندل کلیک روی نوتیف
  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data;
        const screenName = data?.navigateTo as string;
        if (screenName && navigationRef.current) {
          navigationRef.current.navigate(screenName);
        }
      }
    );

    return () => subscription.remove();
  }, []);

  const sendNotification = async (
    title: string,
    body?: string,
    navigateTo?: string
  ) => {
    if (Platform.OS === "web") {
      if (!("Notification" in window)) return;

      if (Notification.permission !== "granted") {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") return;
      }

      const notif = new Notification(title, {
        body,
        tag: "app-notif",
        icon: "/icon-192x192.png" // اگه داری آیکن بده
      });

      notif.onclick = () => {
        if (navigateTo) {
          window.location.href = navigateTo;
        }
      };
    } else {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: { navigateTo },
          sound: "default"
        },
        trigger: null
      });
    }
  };
  const sendNotificationSchajudel = async (
    title: string,
    body?: string,
    navigateTo?: string,
    time?: string,
    type?: "daily" | "claender"
  ) => {
    if (type === "daily") {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: { navigateTo }
        },
        trigger: {
          hour: time ? convertTo24Hour(time) : 0,
          minute: time ? +time?.split(":")[1] : 0,
          type: Notifications.SchedulableTriggerInputTypes.DAILY // 👈 REQUIRED
        }
      });
    } else if (type == "claender") {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: { navigateTo }
        },
        trigger: {
          date: new Date(time || ""),
          type: Notifications.SchedulableTriggerInputTypes.DATE // 👈 REQUIRED
        }
      });
    }
  };
  return (
    <NotificationContext.Provider
      value={{ sendNotification, sendNotificationSchajudel }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return context;
};
