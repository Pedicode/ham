// components/ConnectSocket.tsx
import Colors from "@/constants/Colors";
import { setNotification } from "@/redux/slices/notification.slice";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import { registerForPushNotificationsAsync } from "@/services/notification";
import { disconnectSocket, getSocketInstance } from "@/util/socket";
import React, { useEffect } from "react";
import { Platform } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useNotification } from "./NotificationProvider";

type Props = { children: React.ReactNode };

const ConnectSocket = ({ children }: Props) => {
  const profile = useSelector((state: RootState) => state.profile);
  const dispatch = useDispatch();
  const { sendNotification } = useNotification();
  useEffect(() => {
    let isMounted = true;
    // 👈 آی‌دی کاربر لاگین‌شده

    const initializeSocket = async () => {
      try {
        const socket = await getSocketInstance();
        socket.on("connect", async () => {
          if (!profile._id) return;

          socket.emit("register", { userId: profile._id.toString() });
          if (Platform.OS !== "web") {
            const token = await registerForPushNotificationsAsync(dispatch);
            if (token) {
              socket.emit("push-token", {
                userId: profile._id.toString(),
                token
              });
            }
          }
        });
        socket.on("disconnect", () => {});
        socket.on("connect_error", (error) => {
          console.error("🚨 Connection error:", error);
        });

        socket.on("refresh", (data) => {
          if (!isMounted) return;
          const message = data.message;
          if (message.includes("refetch")) {
            dispatch(setRefresh({ isRefresh: true, message }));
          }
        });

        socket.on("notification", (data) => {
          if (!isMounted) return;
          const message = data.message;
          if (message === "chat") {
            sendNotification("پیام", "شما یک پیام دارید", "/chat");
            dispatch(
              setNotification({
                buttonTitle: "",
                color: Colors.dark.error_icon,
                description: message === "chat" ? "شما یک پیام دارید" : message,
                icon: "envelope-circle-check",
                isOpen: true,
                title: "پیام"
              })
            );
          }

          if (message === "report") {
            sendNotification("پیام", "گزارش کار ارسال شد", "/");
            dispatch(
              setNotification({
                buttonTitle: "",
                color: Colors.dark.error_icon,
                description:
                  message === "chat" ? "گزارش کار ارسال شد" : message,
                icon: "envelope-circle-check",
                isOpen: true,
                title: "گزارش کار"
              })
            );
          }

          if (message === "task") {
            sendNotification("پیام", "تسک ارسال شد", "/");
            dispatch(
              setNotification({
                buttonTitle: "",
                color: Colors.dark.error_icon,
                description: message === "chat" ? "تسک ارسال شد" : message,
                icon: "envelope-circle-check",
                isOpen: true,
                title: "تسک"
              })
            );
          }
        });
      } catch (error) {
        dispatch(
          setNotification({
            buttonTitle: "",
            color: Colors.dark.error_icon,
            description: "متاسفانه قادر به برقراری ارتباط نیستیم",
            icon: "triangle-exclamation",
            isOpen: true,
            title: "سرور"
          })
        );
      }
    };

    initializeSocket();

    return () => {
      isMounted = false;
      disconnectSocket();
    };
  }, [profile._id, dispatch]);

  return <>{children}</>;
};

export default ConnectSocket;
