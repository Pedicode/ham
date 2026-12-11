import { API } from "@/config/api";
import axiosInstance from "@/config/axios";
import Colors from "@/constants/Colors";
import {
  IResponse,
  IUserUpdateProfileDto,
  TSendDataUserCreate
} from "@/interface/user_type.t";
import { setNotification } from "@/redux/slices/notification.slice";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { uriToBlob } from "@/util/uri";
import { convertToEnglishNumbers } from "@/util/validation";
import { Dispatch, UnknownAction } from "@reduxjs/toolkit";
import { router } from "expo-router";
import { Platform } from "react-native";

export class User {
  constructor(private dipatch: Dispatch<UnknownAction>) {}

  async crateUser(
    data: TSendDataUserCreate,
    authPage: boolean
  ): Promise<IResponse> {
    data = { ...data, mobile: convertToEnglishNumbers(data.mobile) };
    let result = {
      message: "",
      statuse: 0
    } as IResponse;

    if (data.imageprofile.uri) {
      const fileBlob = await uriToBlob(data.imageprofile.uri);
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("mobile", data.mobile);
      formData.append("password", data.password);
      data.centrUsername &&
        formData.append("centrUsername", data.centrUsername);
      data.creatorId && formData.append("creatorId", data.creatorId);
      Platform.OS === "web"
        ? formData.append("imageprofile", fileBlob, data.imageprofile.name)
        : formData.append("imageprofile", data.imageprofile);

      formData.append("role", data.role);
      formData.append("username", data.username);
      data.workshop && formData.append("name_job", data.workshop);
      data.filed && formData.append("filed", data.filed);
      data.description && formData.append("description", data.description);
      try {
        const response = await fetch(`${API}user/create`, {
          method: "POST",
          body: formData
        });

        if (!response.ok) {
          const errorData = await response.json();
          result = {
            message: errorData.message,
            statuse: errorData.statusCode
          };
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
        } else {
          result = {
            message: "success",
            statuse: 201
          };
          this.dipatch(
            setNotification({
              color: Colors.dark.success,
              buttonTitle: "",
              description: "ثبت نام با موفقیت انجام شد",
              title: `ثبت نام`,
              isOpen: true,
              icon: "check"
            })
          );
          this.dipatch(
            setRefresh({
              isRefresh: true,
              message: "units"
            })
          );
          authPage && !data.centrUsername
            ? router.push("/account")
            : router.back();
        }
      } catch (error) {
        result = {
          message: "error",
          statuse: 501
        };
      }
    } else {
      this.dipatch(
        setNotification({
          color: Colors.dark.error,
          buttonTitle: "",
          description: "فایل بارگزاری نشده است",
          title: `خطای بارگذاری فایل`,
          isOpen: true,
          icon: "face-frown"
        })
      );
    }

    return result;
  }
  async updateUser(data: IUserUpdateProfileDto): Promise<IResponse> {
    let result = {
      message: "",
      statuse: 0
    } as IResponse;
    const formData = new FormData();
    if (data.image) {
      const fileBlob = await uriToBlob(data.image.uri);
      data.image && Platform.OS === "web"
        ? formData.append("imageprofile", fileBlob, data.image.name)
        : formData.append("imageprofile", data.image);
    }

    data.name && formData.append("name", data.name);
    data.mobile && formData.append("mobile", data.mobile);
    data.centrUsername && formData.append("centrUsername", data.centrUsername);

    data.lastimage && formData.append("lastimage", data.lastimage);
    data.workshop && formData.append("lastimage", data.workshop);

    try {
      const response = await fetch(`${API}user/profile/update`, {
        method: "PUT",
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        result = {
          message: errorData.message,
          statuse: errorData.statusCode
        };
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
      } else {
        result = {
          message: "success",
          statuse: 201
        };
        this.dipatch(
          setNotification({
            color: Colors.dark.success,
            buttonTitle: "",
            description: "ویرایش با موفقیت انجام شد",
            title: `ویرایش`,
            isOpen: true,
            icon: "check"
          })
        );
        this.dipatch(
          setRefresh({
            isRefresh: true,
            message: "units"
          })
        );
        router.back();
      }
    } catch (error) {
      result = {
        message: "error",
        statuse: 501
      };
    }

    return result;
  }
  async addCheckup(data: FormData): Promise<any> {
    const response: any = await axiosInstance
      .post(`${API}technecian/checkup/initial`, data, {
        headers: {
          "Content-Type": "multipart/form-data" // سرآیند مناسب برای ارسال فرم داده
        }
      })
      .then((response) => response);

    if (!response.ok) {
      const errorData = await response.json();
      this.dipatch(
        setNotification({
          color: Colors.dark.error,
          buttonTitle: "",
          description: errorData.message,
          title: `ثبت چکاپ`,
          isOpen: true,
          icon: "face-frown"
        })
      );
      return null;
    }
    return response.data;
  }
}
