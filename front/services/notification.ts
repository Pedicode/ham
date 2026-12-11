// utils/registerPush.ts
import Colors from "@/constants/Colors";
import { setNotification } from "@/redux/slices/notification.slice";
import { AppDispatch } from "@/redux/store";
import { displayError } from "@/util/errror_api";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

export async function registerForPushNotificationsAsync(
  dispatch: AppDispatch
): Promise<string | null> {
  if (!Device.isDevice) {
    dispatch(
      setNotification({
        buttonTitle: "",
        color: Colors.dark.error_icon,
        description: "فقط روی دستگاه واقعی کار می‌کند",
        icon: "triangle-exclamation",
        isOpen: true,
        title: "اعلان ها"
      })
    );

    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    dispatch(
      setNotification({
        buttonTitle: "",
        color: Colors.dark.error_icon,
        description: "دسترسی به اعلان‌ها رد شده",
        icon: "triangle-exclamation",
        isOpen: true,
        title: "اعلان ها"
      })
    );

    return null;
  }

  try {
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ??
      Constants?.easConfig?.projectId;
    const token = (await Notifications.getExpoPushTokenAsync({ projectId }))
      .data;

    return token;
  } catch (err) {
    dispatch(
      setNotification({
        buttonTitle: "",
        color: Colors.dark.error_icon,
        description: displayError(err).message,
        icon: "triangle-exclamation",
        isOpen: true,
        title: "خطا در گرفتن توکن"
      })
    );
    return null;
  }
}
