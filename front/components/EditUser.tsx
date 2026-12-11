import UploadProfile from "@/components/auth/UploadProfile";
import Button from "@/components/Buttom";
import Input from "@/components/Input";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { RootState } from "@/redux/store";
import {
  useGetProfileQuery,
  useUpdateProfileMutation
} from "@/services/profileApi";
import { displayError } from "@/util/errror_api";
import { uriToBlob } from "@/util/uri";
import { isValidPhone, isValidUsername } from "@/util/validation";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View
} from "react-native";
import Animated, {
  Easing,
  SlideInDown,
  SlideInLeft,
  SlideInRight
} from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
import Label from "./Label";

type Props = {};

const EditUser = (prop: Props) => {
  const [imageform, setImageform] = useState<any>({
    name: "",
    type: "",
    uri: ""
  });
  const dispatch = useDispatch();
  const [skip, setSkip] = useState(true);
  const { data, refetch } = useGetProfileQuery(undefined, {
    skip
  });
  const profile = useSelector((state: RootState) => state.profile);

  const {
    control,
    handleSubmit,
    formState: { errors },
    getFieldState
  } = useForm({
    defaultValues: {
      name: profile.name || "",
      username: profile.uid.username,
      mobile: profile.uid.mobile,
      workshop: profile.workshop || "",
      centrUsername: "",
      rol: "nome"
    }
  });
  const [updateProfile, { isError, isSuccess, reset, isLoading, error }] =
    useUpdateProfileMutation({
      fixedCacheKey: "update-profile"
    });

  const [image, setImage] = useState<string | null>(
    profile.logo
      ? profile.logo
      : profile.imageprofile
      ? profile.imageprofile
      : null
  );
  useEffect(() => {
    if (isSuccess) {
      reset();
      setSkip(() => false);
    }
  }, [isSuccess]);
  useEffect(() => {
    if (!skip) {
      refetch();
      router.dismiss();
    }
  }, [skip]);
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
    const { isDirty: mobileworkshop } = getFieldState("workshop");
    const { isDirty: mobilecentrUsername } = getFieldState("centrUsername");
    const { isDirty: username } = getFieldState("username");

    let sendData: any = {};
    nameDirty ? (sendData.name = data.name) : null;
    mobileDirty ? (sendData.mobile = data.mobile) : null;
    mobileworkshop ? (sendData.workshop = data.workshop) : null;
    mobilecentrUsername ? (sendData.centrUsername = data.centrUsername) : null;
    username ? (sendData.username = data.username) : null;
    let fileBlob: any;
    const formData = new FormData();
    if (imageform && imageform.uri) {
      sendData.logo = imageform;
      sendData.lastimage = profile.logo
        ? profile.logo.split("/").pop()
        : profile.imageprofile
        ? profile.imageprofile.split("/").pop()
        : null;
      fileBlob = await uriToBlob(imageform.uri);
      Platform.OS === "web"
        ? formData.append("imageprofile", fileBlob, imageform.name)
        : formData.append("imageprofile", imageform);
    }

    sendData.name && formData.append("name", sendData.name);
    sendData.username && formData.append("username", sendData.username);
    sendData.mobile && formData.append("mobile", sendData.mobile);
    formData.append("role", profile.uid.role);
    sendData.centrUsername &&
      formData.append("centrUsername", sendData.centrUsername);
    sendData.lastimage && formData.append("lastimage", sendData.lastimage);
    sendData.workshop && formData.append("workshop", sendData.workshop);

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
      updateProfile(formData);
    }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      scrollEnabled={true}
      style={{ flex: 1, paddingVertical: 0 }}
    >
      <View style={styles.container}>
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
            gap: 10
          }}
        >
          <Animated.View
            entering={SlideInLeft.duration(1300).easing(Easing.ease)}
          >
            <Label
              lable={`راهنمای انتخاب شناسه کاربری:
- فقط از **حروف انگلیسی** (a-z, A-Z)، **اعداد** (0-9)، علامت **زیرخط (_) یا خط تیره (-)** استفاده کنید.
- استفاده از **فاصله (Space)** یا **حروف فارسی** مجاز نیست.
- شناسه باید **معنادار** و قابل فهم باشد. از انتخاب شناسه‌های نامفهوم خودداری کنید.
مثال‌های معتبر:
• user-2025
• myUsername123`}
              type="subheader"
            />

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

          {["fleetmanager", "repairmanager"].includes(profile.uid.role) ? (
            <>
              <Animated.View
                entering={SlideInLeft.duration(1300).easing(Easing.ease)}
              >
                <Controller
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      value={value}
                      valueState={onChange}
                      placeHolder={"شناسه واحد مرکزی"}
                      iconName={"card-account-details-star-outline"}
                      autoFocus={false}
                      errorType={errors.centrUsername && "empty"}
                      error_message={TextContain.error.empty}
                    />
                  )}
                  name="centrUsername"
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
                      placeHolder={TextContain.auth.reg.user.name_organ}
                      iconName={"id-card"}
                      autoFocus={false}
                      errorType={errors.name && "empty"}
                      error_message={TextContain.error.empty}
                      maxLength={100}
                    />
                  )}
                  name="workshop"
                />
              </Animated.View>
            </>
          ) : null}
          <Animated.View
            entering={SlideInDown.duration(1500).easing(Easing.ease)}
            style={{ margin: 20 }}
          >
            <Button
              title={"ویرایش"}
              style={{ top: Platform.OS !== "web" ? 15 : 20 }}
              onPress={handleSubmit(onSubmit)}
              loader={isLoading}
            />
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </ScrollView>
  );
};

export default EditUser;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 30
  }
});
