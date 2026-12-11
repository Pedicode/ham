import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddUserAccessMutation } from "@/services/commonApi";
import { displayError } from "@/util/errror_api";
import { isValidPhone, isValidUsername } from "@/util/validation";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  SlideInDown,
  SlideInLeft,
  SlideInRight
} from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import Input from "./Input";

type Props = {
  refetch: () => void;
};

const CreateAccessUser = ({ refetch }: Props) => {
  const dispatch = useDispatch();
  const [addUserAccess, { isError, isSuccess, reset, isLoading, error }] =
    useAddUserAccessMutation({
      fixedCacheKey: "add-user-access"
    });

  const {
    control,
    handleSubmit,
    formState: { errors },
    getFieldState
  } = useForm({
    defaultValues: {
      name: "",
      mobile: "",
      username: ""
    }
  });
  const onSubmit = async (data: any) => {
    const isValidMobile = isValidPhone(data.mobile);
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

    addUserAccess(data);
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
      reset();
      refetch();
      router.dismiss();
    }
  }, [error, isSuccess]);
  return (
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
          style={{ margin: 20 }}
        >
          <Button
            title={"ایجاد کاربر"}
            style={{ top: Platform.OS !== "web" ? 15 : 20 }}
            onPress={handleSubmit(onSubmit)}
            loader={isLoading}
          />
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default CreateAccessUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 30
  }
});
