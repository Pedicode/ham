import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IMachinList } from "@/interface/machine";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddMachineAdminMutation } from "@/services/adminApi";
import { displayError } from "@/util/errror_api";
import { uriToBlob } from "@/util/uri";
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
import UploadProfile from "./auth/UploadProfile";
import Button from "./Buttom";
import Input from "./Input";
import Label from "./Label";

type Props = {
  item?: IMachinList;
};

const AddMachineAdmin = ({ item }: Props) => {
  const [image, setImage] = useState<string | null>(item?.image || null);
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
    watch
  } = useForm({
    defaultValues: {
      model: item?.model || "",
      typeMachein: item?.typeMachein || "",
      type: item?.type || "",
      description: item?.description || ""
    }
  });
  const [addMachineAdmin, { isError, isSuccess, reset, isLoading, error }] =
    useAddMachineAdminMutation({
      fixedCacheKey: "addMachineAdmin"
    });
  const onSubmit = async (data: any) => {
    if (!image) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: TextContain.error.emptyProfile,
          icon: "file-image",
          title: "بارگزاری تصویر"
        })
      );
      return;
    }
    const fileBlob = await uriToBlob(imageform.uri);
    const formData = new FormData();
    if (imageform && imageform.uri) {
      Platform.OS === "web"
        ? formData.append("image", fileBlob, imageform.name)
        : formData.append("image", imageform);
    }
    item && item._id && formData.append("_id", item._id);
    formData.append("model", data.model);
    formData.append("description", data.description);
    formData.append("type", data.type);
    formData.append("typeMachein", data.typeMachein);
    addMachineAdmin(formData);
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
      reset();
    }
    if (isSuccess) {
      reset();
      router.back();
    }
  }, [error, isSuccess]);
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ width: "100%" }}>
      <View style={styles.container}>
        <View
          style={{
            width: "100%",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <UploadProfile
            image={image}
            setImage={setImage}
            setImageform={setImageform}
            title="بارگزاری تصویر دستگاه"
          />
        </View>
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
            style={styles.row}
          >
            <Label lable={"مدل خودرو: مثلا وانت"} type="subheader" />
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  autoCapitalize="none"
                  placeHolder={"لطفا مدل خودرو را بنویسید"}
                  iconName={"ambulance"}
                  autoFocus={false}
                  errorType={errors.model && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="model"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInLeft.duration(1350).easing(Easing.ease)}
          >
            <Label lable={"نوع دستگاه:  مثلا نیسان"} type="subheader" />
            <Controller
              control={control}
              rules={{ required: true, minLength: 3, maxLength: 30 }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  autoCapitalize="none"
                  placeHolder={"لطفا نوع دستگاه را بنویسید. "}
                  iconName={"bus-alert"}
                  autoFocus={false}
                  errorType={errors.typeMachein && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="typeMachein"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInLeft.duration(1400).easing(Easing.ease)}
            style={styles.row}
          >
            <Label lable={"نوع خودرو:  مثلا جرثقیل"} type="subheader" />
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  autoCapitalize="none"
                  placeHolder={"لطفا نوع خودرو حامل را بنویسید."}
                  iconName={"boom-gate-arrow-down-outline"}
                  autoFocus={false}
                  errorType={errors.typeMachein && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="type"
            />
          </Animated.View>
          <Animated.View
            entering={SlideInLeft.duration(1350).easing(Easing.ease)}
          >
            <Label
              lable={"توضیحات فنی :  3تن،دکل 10متر-سه کشو"}
              type="subheader"
            />
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  valueState={onChange}
                  autoCapitalize="none"
                  multiline
                  numberOfLines={3}
                  placeHolder={"لطفا توضیحات فنی  را بنویسید."}
                  iconName={"tanker-truck"}
                  autoFocus={false}
                  errorType={errors.description && "empty"}
                  error_message={TextContain.error.empty}
                />
              )}
              name="description"
            />
          </Animated.View>

          <Animated.View
            entering={SlideInDown.duration(1500).easing(Easing.ease)}
            style={{ justifyContent: "center", alignItems: "center" }}
          >
            <Button
              title={"ثبت"}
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

export default AddMachineAdmin;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 20,
    paddingHorizontal: 20,

    gap: 30
  },
  row: {
    width: "100%"
  }
});
