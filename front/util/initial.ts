import axiosInstance from "@/config/axios";
import { initializeAuth } from "@/redux/slices/authSlice";
import { setProfile } from "@/redux/slices/profile.slice";
import storageUtil from "@/ui/storage";
import { router } from "expo-router";
import { Platform } from "react-native";
import { Dispatch, UnknownAction } from "redux";

export const getLogginToken = async (dispatch: Dispatch<UnknownAction>) => {
  if (Platform.OS === "web") {
    try {
      const response = await axiosInstance.get("/common");
      if (response.data.uri) {
        const profile = await axiosInstance.get("/user/profile");
        if (profile.data) {
          dispatch(setProfile(profile.data));
          router.replace(response.data.uri);
        } else {
          router.replace("/");
        }
      }
    } catch (error) {
      router.replace("/(auth)");
    }
  } else {
    const accesstoken = await storageUtil.getItem("token");
    const refreshtoken = await storageUtil.getItem("refreshToken");
    if (accesstoken && refreshtoken) {
      dispatch(
        initializeAuth({
          accessToken: accesstoken,
          refreshToken: refreshtoken
        })
      );
      try {
        const response = await axiosInstance.get("/common");
        router.replace(response.data.uri);
      } catch (error) {}
    } else {
      router.replace("/(auth)");
    }
  }
};
