import { NotificationProvider } from "@/components/NotificationProvider";
import SystemProvider from "@/components/SystemProvider";
import WebUpdateHandler from "@/components/WebUpdateHandler";
import Colors from "@/constants/Colors";
import {
  FontAwesome6,
  MaterialCommunityIcons,
  MaterialIcons
} from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as Updates from "expo-updates";
import React, { useEffect, useState } from "react";
import { Alert, Button, Platform, StatusBar, Text, View } from "react-native";
import { Provider } from "react-redux";
import { store } from "../redux/store";

export default function RootLayoutNav() {
  const [updateAvailable, setUpdateAvailable] = useState(false);

  const [fontsLoaded] = useFonts({
    "Shabnam-Regular": require("../assets/fonts/Shabnam.ttf"),
    "Shabnam-Bold": require("../assets/fonts/Shabnam-Bold.ttf"),
    "Shabnam-Light": require("../assets/fonts/Shabnam-Light.ttf"),
    ...MaterialIcons.font,
    ...MaterialCommunityIcons.font,
    ...FontAwesome6.font
  });

  useEffect(() => {
    if (Platform.OS !== "web") {
      checkForUpdates();
    }
  }, []);
  useEffect(() => {}, []);
  const checkForUpdates = async () => {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        setUpdateAvailable(true);
      }
    } catch (error) {
      console.warn("خطا در بررسی آپدیت:", error);
    }
  };

  const doUpdate = async () => {
    try {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    } catch (error) {
      Alert.alert("خطا", "آپدیت انجام نشد");
    }
  };

  // در حال بارگذاری فونت
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontFamily: "System", fontSize: 16 }}>
          در حال بارگذاری فونت‌ها...
        </Text>
      </View>
    );
  }

  // برای وب: پیچیدن در WebUpdateHandler
  if (Platform.OS === "web") {
    return (
      <WebUpdateHandler>
        <MainApp />
      </WebUpdateHandler>
    );
  }

  // برای موبایل: نمایش صفحه آپدیت یا اجرای برنامه
  return (
    <View style={{ flex: 1 }}>
      {updateAvailable ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: Colors.dark.background
          }}
        >
          <Text
            style={{
              fontFamily: "Shabnam-Regular",
              fontSize: 16,
              marginBottom: 10
            }}
          >
            نسخه جدید موجود است!
          </Text>
          <Button title="آپدیت کن" onPress={doUpdate} />
        </View>
      ) : (
        <MainApp />
      )}
    </View>
  );
}

function MainApp() {
  return (
    <Provider store={store}>
      <SystemProvider>
        <StatusBar hidden={true} />
        <NotificationProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                flex: 1,
                backgroundColor: Colors.dark.background
              }
            }}
            initialRouteName="index"
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="nopermission" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(driver)" />
            <Stack.Screen name="(fleetmanager)" />
            <Stack.Screen name="(repairmanager)" />
            <Stack.Screen name="(superviser)" />
            <Stack.Screen name="(technecian)" />
            <Stack.Screen
              name="form"
              options={{
                presentation: "transparentModal",
                contentStyle: {
                  backgroundColor: Colors.dark.back_form_back
                }
              }}
            />
            <Stack.Screen
              name="selectbox"
              options={{
                presentation: "transparentModal",
                contentStyle: {
                  backgroundColor: Colors.dark.back_form_back
                }
              }}
            />
            <Stack.Screen name="chat" />
            <Stack.Screen name="chatreader" />
            <Stack.Screen name="note" />
            <Stack.Screen name="alarm" />
          </Stack>
        </NotificationProvider>
      </SystemProvider>
    </Provider>
  );
}
