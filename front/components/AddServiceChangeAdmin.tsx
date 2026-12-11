import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddServicesAdminMutation } from "@/services/adminApi";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Platform, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  SlideInDown,
  SlideInLeft
} from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import Input from "./Input";
import Label from "./Label";

type Props = {
  setAdd: React.Dispatch<React.SetStateAction<boolean>>;
  item?: IResponsSearchUID;
};

const AddServiceChangeAdmin = ({ setAdd, item }: Props) => {
  const [addServicesAdmin, { isLoading, isSuccess, error, reset }] =
    useAddServicesAdminMutation({
      fixedCacheKey: "addServicesAdmin"
    });
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    defaultValues: {
      name: item?.name || "",
      duration: item?.duration || 0
    }
  });
  const onSubmit = (data: any) => {
    let dataFiled: any;
    dataFiled = {
      name: data.name,
      duration: +data.duration
    };
    if (item?._id) {
      dataFiled._id = item._id;
      dataFiled.action = "update";
    }
    addServicesAdmin(dataFiled).unwrap();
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
      setAdd(() => true);
      router.back();
    }
  }, [error, isSuccess]);
  return (
    <View style={styles.container}>
      <Animated.View
        entering={SlideInLeft.duration(400).easing(Easing.ease)}
        style={styles.row}
      >
        <Label lable={"نوع سرویس:  مثلا تعویض روغن موتور"} type="subheader" />
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              autoCapitalize="none"
              placeHolder={"لطفا نام سرویس را بنویسید."}
              iconName={"car-wrench"}
              autoFocus={false}
              errorType={errors.name && "empty"}
              error_message={TextContain.error.empty}
            />
          )}
          name="name"
        />
      </Animated.View>

      <Animated.View
        entering={SlideInLeft.duration(500).easing(Easing.ease)}
        style={styles.row}
      >
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              autoCapitalize="none"
              keyboardType="decimal-pad"
              placeHolder={"لطفا مدت کارکرد سرویس را بنویسید."}
              iconName={"car-speed-limiter"}
              autoFocus={false}
              errorType={errors.duration && "empty"}
              error_message={TextContain.error.empty}
            />
          )}
          name="duration"
        />
      </Animated.View>
      <Animated.View entering={SlideInDown.duration(600).easing(Easing.ease)}>
        <Button
          title={TextContain.auth.reg.registery_title}
          style={{ top: Platform.OS !== "web" ? 15 : 20 }}
          onPress={handleSubmit(onSubmit)}
          loader={isLoading}
        />
      </Animated.View>
    </View>
  );
};

export default AddServiceChangeAdmin;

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
