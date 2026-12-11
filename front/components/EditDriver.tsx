import UploadProfile from "@/components/auth/UploadProfile";
import Button from "@/components/Buttom";
import Input from "@/components/Input";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useUpdateProfileDriverMutation } from "@/services/profileApi";
import { displayError } from "@/util/errror_api";
import { uriToBlob } from "@/util/uri";
import { isValidPhone, isValidUsername } from "@/util/validation";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import Animated, {
  Easing,
  SlideInDown,
  SlideInLeft,
  SlideInRight
} from "react-native-reanimated";
import { useDispatch } from "react-redux";

type Props = {
  item: any;
};

const EditDriver = ({ item }: Props) => {
  const [imageform, setImageform] = useState<any>({
    name: "",
    type: "",
    uri: ""
  });
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: { errors },
    getFieldState
  } = useForm({
    defaultValues: {
      name: item.name || "",
      username: item.uid.username,
      mobile: item.uid.mobile
    }
  });
  const [updateProfileDriver, { isError, isSuccess, reset, isLoading, error }] =
    useUpdateProfileDriverMutation({
      fixedCacheKey: "update-profile-driver"
    });

  const [image, setImage] = useState<string | null>(item.imageprofile);
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
    }
  }, [isSuccess]);

  useEffect(() => {
    if (isError) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(error).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "یاداشت"
        })
      );
    }
  }, [isError]);

  const onSubmit = async (data: any) => {
    if (!isValidUsername(data.username)) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: TextContain.error.isNotvalidUsername,
          icon: "file-image",
          title: "شناسه کاربری"
        })
      );
      return;
    }
    const isValidMobile = isValidPhone(data.mobile);
    if (!isValidMobile) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: TextContain.error.isNotValidMobile,
          icon: "mobile",
          title: "شماره همراه"
        })
      );
      return;
    }
    const { isDirty: nameDirty } = getFieldState("name");
    const { isDirty: mobileDirty } = getFieldState("mobile");
    const { isDirty: username } = getFieldState("username");

    let sendData: any = {};
    nameDirty ? (sendData.name = data.name) : null;
    mobileDirty ? (sendData.mobile = data.mobile) : null;
    username ? (sendData.username = data.username) : null;
    let fileBlob: any;
    const formData = new FormData();
    if (imageform && imageform.uri) {
      sendData.logo = imageform;
      sendData.lastimage = item.imageprofile;

      fileBlob = await uriToBlob(imageform.uri);
      Platform.OS === "web"
        ? formData.append("imageprofile", fileBlob, imageform.name)
        : formData.append("imageprofile", imageform);
    }

    sendData.name && formData.append("name", sendData.name);
    formData.append("id", item.uid._id);
    sendData.username && formData.append("username", sendData.username);
    sendData.mobile && formData.append("mobile", sendData.mobile);
    sendData.lastimage && formData.append("lastimage", sendData.lastimage);
    const entries =
      formData instanceof FormData
        ? Array.from((formData as any).entries())
        : [];
    const isEmpty = entries.length === 0;

    if (isEmpty) {
      reset();
      router.dismiss();
      return null;
    } else {
      updateProfileDriver(formData);
    }
  };

  return (
    <View style={{ width: "100%" }}>
      <View style={{ width: "100%", alignItems: "center", gap: 10 }}>
        <UploadProfile
          image={image}
          setImage={setImage}
          setImageform={setImageform}
        />
        <KeyboardAvoidingView
          behavior="height"
          style={{
            width: Platform.OS === "web" ? Size.mobile.max_width : "100%",

            ...(Platform.OS === "web"
              ? { writingDirection: "rtl" }
              : { direction: "rtl" }),
            // 渲染组件
            gap: 10
          }}
        >
          <Animated.View
            entering={SlideInLeft.duration(1300).easing(Easing.ease)}
          >
            <Controller
              control={control}
              rules={{ required: true, minLength: 3, maxLength: 30 }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  maxLength={30}
                  minLength={3}
                  autoCapitalize="none"
                  autoComplete="username"
                  placeHolder={TextContain.auth.reg.user.username}
                  iconName={"account-circle"}
                  autoFocus={false}
                  errorType={errors.username && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="username"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInLeft.duration(1300).easing(Easing.ease)}
          >
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  placeHolder={TextContain.auth.reg.user.familyname}
                  iconName={"account-eye"}
                  autoFocus={false}
                  errorType={errors.name && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="name"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInRight.duration(1400).easing(Easing.ease)}
          >
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  placeHolder={TextContain.auth.reg.user.mobile}
                  iconName={"cellphone-cog"}
                  autoFocus={false}
                  errorType={errors.name && "empty"}
                  error_message={TextContain.error.empty}
                  keyboardType="phone-pad"
                  maxLength={11}
                  minLength={11}
                />
              )}
              name="mobile"
            />
          </Animated.View>

          <Animated.View
            entering={SlideInDown.duration(1500).easing(Easing.ease)}
          >
            <Button
              title={"ویرایش"}
              onPress={handleSubmit(onSubmit)}
              loader={isLoading}
            />
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

export default EditDriver;
