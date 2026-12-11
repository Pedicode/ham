import { RootState } from "@/redux/store";
import React from "react";
import { StyleSheet } from "react-native";
import { Provider } from "react-native-paper";
import { useSelector } from "react-redux";
import AlarmNotification from "./AlarmNotification";

type Props = {
  children: React.ReactNode;
};

const SystemProvider = ({ children }: Props) => {
  const { isOpen: notification } = useSelector(
    (state: RootState) => state.notification
  );
  return (
    <Provider>
      {notification ? <AlarmNotification /> : null}
      {children}
    </Provider>
  );
};

export default SystemProvider;

const styles = StyleSheet.create({});
