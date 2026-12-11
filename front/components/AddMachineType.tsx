import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddMachinTypeMutation } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import Input from "./Input";
import Label from "./Label";

type Props = {};

const AddMachineType = (props: Props) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: ""
    }
  });
  const dipatch = useDispatch();
  const [addMachinType, { isLoading, isSuccess, reset, error }] =
    useAddMachinTypeMutation({
      fixedCacheKey: "addmachin"
    });

  const onSubmit = (data: any) => {
    addMachinType({ name: data.name });
  };
  useEffect(() => {
    if (isSuccess) {
      dipatch(
        setNotification({
          color: Colors.dark.success,
          buttonTitle: "",
          description: "ثبت ماشین با موفقیت انجام شد",
          title: `ثبت ماشین`,
          isOpen: true,
          icon: "check"
        })
      );
      reset();
      router.dismiss();
      setValue("name", "");
    }
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      <Label lable="مثال : بالابر ، جرثقیل" type="subheader" />

      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            value={value}
            valueState={onChange}
            placeHolder={"نام ماشین"}
            iconName={"truck-plus"}
            autoFocus={false}
            errorType={errors.name && "empty"}
            error_message={TextContain.error.empty}
          />
        )}
        name="name"
      />
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Button
          title={"ثبت ماشین"}
          onPress={handleSubmit(onSubmit)}
          style={{ borderRadius: 13 }}
          loader={isLoading}
        />
      </View>
    </View>
  );
};

export default AddMachineType;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    top: -20,
    gap: 10,
    paddingHorizontal: 20,
    ...getRTLStyle()
  }
});
