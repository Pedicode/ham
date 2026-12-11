import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useSinginMutation } from "@/services/authApi";
import storageUtil from "@/ui/storage";
import { displayError } from "@/util/errror_api";
import { Pdate } from "@/util/pDate";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import Animated, {
  Easing,
  FadeInRight,
  FadeInUp,
  SlideInLeft,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight
} from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "../Buttom";
import Input from "../Input";
import Label from "../Label";

type Props = {
  login: string;
};

const pDate = new Pdate();
const AForm = ({ login }: Props) => {
  const [usernameValue, setUsernameValue] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const dispatch = useDispatch();
  const [singin, { error, isLoading, isSuccess, reset, data, isError }] =
    useSinginMutation({
      fixedCacheKey: "sing-in"
    });

  const onSubmit = async () => {
    if (!usernameValue) {
      dispatch(
        setNotification({
          color: Colors.dark.error,
          buttonTitle: "",
          description: "شناسه را وارد کنید",
          title: `شناسه ورودی`,
          isOpen: true,
          icon: "face-frown"
        })
      );
      return;
    }
    if (!password) {
      dispatch(
        setNotification({
          color: Colors.dark.error,
          buttonTitle: "",
          description: "رمز عبور را وارد کنید",
          title: `شناسه ورودی`,
          isOpen: true,
          icon: "face-frown"
        })
      );
      return;
    }
    const datat = {
      username: usernameValue,
      password
    };
    singin(datat);
  };
  const storageToken = async (accessToken: string, refreshToken: string) => {
    await storageUtil.setItem("refreshToken", refreshToken);
    await storageUtil.setItem("token", accessToken);
    router.push("/(auth)/initial");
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
      if (data.accessToken && data.refreshToken) {
        storageToken(data.accessToken, data.refreshToken);
        reset();
      }
    } else if (isError) {
      reset();
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(error).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "لاگین"
        })
      );
    }
  }, [error, isSuccess]);
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      keyboardVerticalOffset={80}
    >
      <Animated.View
        entering={FadeInRight.duration(400).easing(Easing.ease)}
        style={styles.header}
      >
        <Label type="caption" lable={login} iconName="circle-user" />
        <Label type="subheader" lable={pDate.getPdateAlfaFormat()} />
      </Animated.View>
      {/* {getCodeEnable && (
        <Animated.View
          entering={SlideInLeft.duration(1000).easing(Easing.ease)}
          exiting={SlideOutRight.duration(800).easing(Easing.ease)}
          style={{ gap: 15 }}
        >
          <CodeLogin code={Array.from(codeValue)} done={showKeyboard} />
          <TextInput
            value={codeValue}
            onChangeText={setCodeValue}
            style={styles.input}
            maxLength={7}
            keyboardType="decimal-pad"
            ref={codeRef}
          />
          
        </Animated.View>
      )} */}
      {/* {!getCodeEnable && ( */}
      <Animated.View
        entering={SlideInRight.duration(1000).easing(Easing.ease)}
        exiting={SlideOutLeft.duration(800).easing(Easing.ease)}
        style={{ gap: 15 }}
      >
        <Input
          value={usernameValue}
          valueState={setUsernameValue}
          placeHolder={"شناسه / شماره همراه"}
          autoCapitalize={"none"}
          iconName={"card-account-details-outline"}
          autoFocus={false}
          onSubmitEditing={onSubmit}
          keyboardType="default"
          autoComplete="username"
          errorType={"none"}
          textAlign="left"
          maxLength={30}
          error_message={TextContain.error.empty}
        />
      </Animated.View>
      <Animated.View
        entering={SlideInLeft.duration(1200).easing(Easing.ease)}
        exiting={SlideOutRight.duration(900).easing(Easing.ease)}
        style={{ gap: 15 }}
      >
        <Input
          value={password}
          valueState={setPassword}
          placeHolder={"رمز عبور"}
          autoCapitalize={"none"}
          iconName={"key-variant"}
          autoComplete="password"
          secureTextEntry
          onSubmitEditing={onSubmit}
          keyboardType="default"
          errorType={"none"}
          textAlign="left"
          maxLength={20}
          minLength={8}
          error_message={TextContain.error.empty}
        />
      </Animated.View>
      <Animated.View
        entering={FadeInUp.duration(1150).easing(Easing.ease)}
        style={{
          flexDirection: "row",
          justifyContent: "flex-end",
          alignItems: "center"
        }}
      >
        {/* <TouchableOpacity onPress={forgetPass}>
          <Label
            type="subheader"
            lable={"درخواست کد مجدد"}
            stl={{ color: Colors.dark.link }}
          />
        </TouchableOpacity> */}
      </Animated.View>
      <Animated.View
        style={{
          width: "100%",
          justifyContent: "center",
          alignItems: "center"
        }}
        entering={FadeInUp.duration(1300).easing(Easing.ease)}
      >
        <Button
          title={"ورود"}
          style={{ top: Platform.OS !== "web" ? 15 : 20 }}
          onPress={onSubmit}
          loader={isLoading}
        />
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default AForm;

const styles = StyleSheet.create({
  container: {
    gap: 10,
    top: 30
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    alignItems: "center"
  },
  input: {
    position: "absolute",
    zIndex: -1,
    //@ts-ignore
    outlineWidth: 0,
    top: -600
  }
});
