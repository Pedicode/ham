import * as Notifications from "expo-notifications";
import React from "react";
import { Button } from "react-native";

export const NotificationScheduler = () => {
  const scheduleNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "یادآوری 🔔",
        body: "یادت نره کارتو انجام بدی!"
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2
      }
    });
  };

  return <Button title="ارسال اعلان تستی" onPress={scheduleNotification} />;
};
