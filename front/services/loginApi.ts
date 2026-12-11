import { API } from "@/config/api";
import Colors from "@/constants/Colors";
import { Ivertification } from "@/interface/auth.type";
import { setNotification } from "@/redux/slices/notification.slice";
import storageUtil from "@/ui/storage";
import axios from "axios";
import { router } from "expo-router";
import { Dispatch, UnknownAction } from "redux";

export class Authenticate {
  constructor(private dipatch: Dispatch<UnknownAction>) {}

  async singin(username: string, password: string): Promise<boolean> {
    try {
      const response = await fetch(`${API}auth/singin`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username })
      });

      if (response.ok) {
        const data = await response.json();
        if (data?.statusCode === 202) {
          this.dipatch(
            setNotification({
              color: Colors.dark.error,
              buttonTitle: "",
              description: data.code,
              title: `کد شما`,
              isOpen: true,
              icon: "face-frown"
            })
          );
          return true;
        }
      } else {
        const errorData = await response.json();
        this.dipatch(
          setNotification({
            color: Colors.dark.error,
            buttonTitle: "",
            description: errorData.message,
            title: `خطای ${errorData.statusCode}`,
            isOpen: true,
            icon: "face-frown"
          })
        );
        return false;
      }
    } catch (error) {
      this.dipatch(
        setNotification({
          color: Colors.dark.error,
          buttonTitle: "",
          description: "error.message",
          title: `خطای ${""}`,
          isOpen: true,
          icon: "face-frown"
        })
      );
    }
    return false;
  }

  async vertificationCode(data: Ivertification) {
    try {
      const response = await axios.post(`${API}auth/vertification`, data, {
        headers: {
          "Content-Type": "application/json", // Specify the content type of the request body
          Accept: "application/json" // Specify the expected response type
        },
        withCredentials: true
      });

      if (response?.data?.accessToken) {
        await storageUtil.setItem("refreshToken", response?.data?.refreshToken);
        await storageUtil.setItem("accessToken", response?.data?.accessToken);
        router.push("/(auth)/initial");
      }
    } catch (error: unknown) {
      let errorDescription = "خطای نامشخص";

      // Check if the error has a response (e.g., AxiosError)
      if (typeof error === "object" && error !== null && "response" in error) {
        const response = (error as any).response;
        if (response && typeof response === "object") {
          if (response.status === 406) {
            this.dipatch(
              setNotification({
                color: Colors.dark.error,
                buttonTitle: "",
                description: "کد معتبر نیست لطفا دوباره کد را وارد کنید",
                title: `کد اعتبار`,
                isOpen: true,
                icon: "face-frown"
              })
            );
          }
          errorDescription = `Error ${response.status}: ${response.statusText}`;
        }
      }
    }
    return false;
  }
}
