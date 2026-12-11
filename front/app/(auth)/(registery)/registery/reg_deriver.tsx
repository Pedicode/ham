import UploadProfile from "@/components/auth/UploadProfile";
import UserRegHeader from "@/components/auth/UserRegHeader";
import Button from "@/components/Buttom";
import Container from "@/components/Container";
import Input from "@/components/Input";
import Label from "@/components/Label";
import { PasswordStrengthMeter } from "@/components/PasswordStrengthMeter";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import { TDriver, UserState, UserType } from "@/interface/user_type.t";
import { setNotification } from "@/redux/slices/notification.slice";
import { User } from "@/services/user.class";
import { Media } from "@/ui/media.class";
import {
  compairPassword,
  isValidPhone,
  isValidUsername
} from "@/util/validation";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import Animated, {
  Easing,
  SlideInDown,
  SlideInLeft,
  SlideInRight
} from "react-native-reanimated";
import { useDispatch } from "react-redux";

type Props = {
  showHeder?: boolean;
  codeOrgan?: string;
};

const media = new Media();
const RegDriver = ({ showHeder = true, codeOrgan }: Props) => {
  const [imageform, setImageform] = useState<any>({
    name: "",
    type: "",
    uri: ""
  });
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const userCalss = new User(dispatch);
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    defaultValues: {
      name: "",
      mobile: "",
      password: "",
      repeatpassword: "",
      username: ""
    }
  });
  const password = watch("password");
  const onSubmit = (data: any) => {
    if (!image) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: TextContain.error.emptyProfile,
          icon: "file-image",
          title: "پروفایل"
        })
      );
      return;
    }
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
    if (!compairPassword(data.password, data.repeatpassword)) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "تکرار رمز عبور مشابه نیست",
          icon: "file-image",
          title: "رمز عبور"
        })
      );
      return;
    }
    if (!image) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: TextContain.error.emptyProfile,
          icon: "file-image",
          title: "پروفایل"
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
    const sendData: TDriver = {
      imageprofile: imageform,
      name: data.name,
      username: data.username,
      password: data.password,
      mobile: data.mobile,
      role: UserType.DRIVER,
      state: UserState.ACTIVE,
      creatorId: codeOrgan ? codeOrgan : ""
    };

    setIsLoading(() => true);

    userCalss.crateUser(sendData, showHeder).then(() => {
      setIsLoading(() => false);
    });
  };
  const [image, setImage] = useState<string | null>(null);
  const { width } = useWindowDimensions();
  return (
    <Container>
      {showHeder ? (
        <UserRegHeader
          title={TextContain.auth.reg.user.driver.title}
          sub_title={TextContain.auth.reg.registery_title}
          titleBack={TextContain.back}
          row={Platform.OS === "web" ? "row-reverse" : "row"}
          width_item={width / 2}
          image={require("@/assets/images/truck_icon.png")}
          shared="driver"
        />
      ) : null}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <UploadProfile
            image={image}
            setImage={setImage}
            setImageform={setImageform}
          />
          <KeyboardAvoidingView
            behavior="height"
            style={{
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
                    error_message={"رمز عبور باید حداقل ۸ کاراکتر باشد"}
                  />
                )}
                name="name"
              />
            </Animated.View>
            <Animated.View
              entering={SlideInLeft.duration(1350).easing(Easing.ease)}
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
              entering={SlideInLeft.duration(1400).easing(Easing.ease)}
            >
              <Label
                lable="حداقل رمز عبور ۸ کاراکتر و از کاراکتر های @ _ و کوچیک و بزرگ استفاده کنید"
                type="subheader"
              />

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
              <PasswordStrengthMeter password={password} />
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
                title={TextContain.auth.reg.registery_title}
                style={{ top: Platform.OS !== "web" ? 15 : 20 }}
                onPress={handleSubmit(onSubmit)}
                loader={isLoading}
              />
            </Animated.View>
          </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </Container>
  );
};

export default RegDriver;

const styles = StyleSheet.create({
  container: {
    width: Size.mobile.form_width - 20,
    height: "100%",
    paddingVertical: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 30
  }
});
