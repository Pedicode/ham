import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddGasMutation } from "@/services/commonApi";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import PersianDatePicker from "./DataPicker";
import GroupBox from "./GroupBox";
import Input from "./Input";
import TimePickerInput from "./TimePickerInput";

type Props = {
  mid: string;
  kilometer: number;
};

const AddGasInfo = ({ kilometer, mid }: Props) => {
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState("");
  const [stime, setSTime] = useState<Date>(new Date());

  const [addGas, { isSuccess, reset, isError, error }] = useAddGasMutation({
    fixedCacheKey: "add_gas"
  });
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
    getFieldState
  } = useForm({
    defaultValues: {
      gasamount: 0,
      kilometer: kilometer,
      namegasstation: "",
      disc: ""
    }
  });
  const onsubmit = (data: any) => {
    const items = {
      gasamount: +data.gasamount,
      kilometer: +data.kilometer,
      date: selectedDate,
      time: stime.getHours().toString() + ":" + stime.getMinutes().toString(),
      namegasstation: data.namegasstation,
      disc: data.disc,
      machineID: mid
    };

    addGas(items);
  };
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.back();
    }
  }, [isSuccess]);
  useEffect(() => {
    if (isError) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(errors).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "مدیریت سوخت"
        })
      );
    }
  }, [isError]);
  return (
    <ScrollView style={styles.wrap}>
      <View style={{ margin: 5 }}>
        <GroupBox lable="تاریخ">
          <PersianDatePicker
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />
        </GroupBox>
        <GroupBox lable="ساعت شروع">
          <TimePickerInput setTime={setSTime} time={stime} />
        </GroupBox>
      </View>
      <View
        style={{
          gap: 10,
          justifyContent: "center",
          alignItems: "center",
          width: "100%"
        }}
      >
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"کیلومتر فعلی"}
              iconName={"gauge-low"}
              autoFocus={true}
              style={{ width: "100%" }}
              textAlign="left"
              errorType={errors.kilometer && "empty"}
              error_message={TextContain.error.empty}
              keyboardType="decimal-pad"
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="kilometer"
        />
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              style={{ width: "100%" }}
              placeHolder={"مقدار سوخت"}
              iconName={"cup-water"}
              errorType={errors.gasamount && "empty"}
              error_message={TextContain.error.empty}
              textAlign="left"
              keyboardType="decimal-pad"
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="gasamount"
        />
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              style={{ width: "100%" }}
              placeHolder={"نام جایگاه سوخت"}
              maxLength={60}
              iconName={"gas-station"}
              errorType={errors.namegasstation && "empty"}
              error_message={TextContain.error.empty}
              textAlign="right"
              keyboardType="default"
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="namegasstation"
        />
        <Controller
          control={control}
          rules={{ required: false }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              style={{ width: "100%" }}
              placeHolder={"سایر توضیحات"}
              iconName={"clipboard-text"}
              errorType={errors.disc && "empty"}
              error_message={TextContain.error.empty}
              textAlign="right"
              keyboardType="default"
              maxLength={150}
              autoCapitalize="none"
              multiline
              numberOfLines={4}
              selectTextOnFocus={false}
            />
          )}
          name="disc"
        />
        <Button title="ثبت " onPress={handleSubmit(onsubmit)} />
      </View>
    </ScrollView>
  );
};

export default AddGasInfo;

const styles = StyleSheet.create({
  wrap: {
    flex: 1
  }
});
