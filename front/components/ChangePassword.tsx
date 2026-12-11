import Input from "@/components/Input";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useSingoutMutation } from "@/services/commonApi";
import { useChangePasswordMutation } from "@/services/profileApi";
import storageUtil from "@/ui/storage";
import { displayError } from "@/util/errror_api";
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
  SlideInLeft
} from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import Label from "./Label";
import { PasswordStrengthMeter } from "./PasswordStrengthMeter";

type Props = {};

const ChangePassword = (prop: Props) => {
  const [imageform, setImageform] = useState<any>({
    name: "",
    type: "",
    uri: ""
  });
  const dispatch = useDispatch();
  const [changePassword, { isSuccess, reset, data, error, isLoading }] =
    useChangePasswordMutation({
      fixedCacheKey: "changePassword"
    });
  const [singout] = useSingoutMutation({
    fixedCacheKey: "signout"
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
    getFieldState,
    watch
  } = useForm({
    defaultValues: {
      password: "",
      previouPassword: "",
      repeatpassword: ""
    }
  });
  const password = watch("password");

  const onSubmit = async (data: any) => {
    const sendData = {
      previouPassword: data.previouPassword,
      password: data.password
    };
    changePassword(sendData);
  };
  const removeStorage = async () => {
    await storageUtil.removeItem("token");
    await storageUtil.removeItem("refreshToken");
  };
  useEffect(() => {
    if (error) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(error).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: displayError(error).title
        })
      );
    }
    if (isSuccess) {
      dispatch(
        setNotification({
          color: Colors.dark.success,
          buttonTitle: "",
          description: "تغییر رمز با موفقیت انجام شد",
          title: `تغییر رمز`,
          isOpen: true,
          icon: "check"
        })
      );
      removeStorage();
      singout();
      reset();

      router.push("/");
    }
  }, [error, isSuccess]);
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      scrollEnabled={true}
      style={{ flex: 1, paddingVertical: 0 }}
    >
      <View style={styles.container}>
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
            entering={SlideInLeft.duration(1350).easing(Easing.ease)}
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
                  placeHolder={"رمز عبور قبلی"}
                  iconName={"key-variant"}
                  secureTextEntry
                  autoFocus={false}
                  errorType={errors.previouPassword && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="previouPassword"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInLeft.duration(1400).easing(Easing.ease)}
          >
            <Label
              lable="حداقل رمز عبور ۸ کاراکتر و از کاراکتر های @ _ و کوچیک و بزرگ استفاده کنید"
              type="subheader"
            />
            <PasswordStrengthMeter password={password} />
            <Controller
              control={control}
              rules={{ required: true, minLength: 8, maxLength: 20 }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  placeHolder={"رمز عبور"}
                  iconName={"key-variant"}
                  secureTextEntry
                  maxLength={20}
                  minLength={8}
                  autoFocus={false}
                  errorType={errors.password && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="password"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInLeft.duration(1350).easing(Easing.ease)}
          >
            <Controller
              control={control}
              rules={{ required: true, minLength: 8, maxLength: 20 }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  placeHolder={"تکرار رمز عبور"}
                  iconName={"key-variant"}
                  secureTextEntry
                  maxLength={20}
                  minLength={8}
                  autoFocus={false}
                  errorType={errors.repeatpassword && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="repeatpassword"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInDown.duration(1600).easing(Easing.ease)}
            style={{ margin: 20 }}
          >
            <Button
              title={"تغییر رمز عبور"}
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

export default ChangePassword;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 30
  }
});
