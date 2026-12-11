import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddReportDriverMutation } from "@/services/commonApi";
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
import Label from "./Label";
import TimePickerInput from "./TimePickerInput";
type Props = {
  mid: string;
  kilometer: number;
};

const AddReportDriver = ({ kilometer, mid }: Props) => {
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState("");

  const [stime, setSTime] = useState<Date>(new Date());
  const [etime, setETime] = useState<Date>(new Date());

  const [addReportDriver, { isSuccess, reset, isError, error }] =
    useAddReportDriverMutation({
      fixedCacheKey: "add_report"
    });
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
    getFieldState
  } = useForm({
    defaultValues: {
      date: "",
      timeStart: "",
      timeEnd: "",
      director: "",
      place: "",
      kilometer: kilometer,
      disc: ""
    }
  });
  const onsubmit = (data: any) => {
    const items = {
      date: selectedDate,
      timeStart: stime,
      timeEnd: etime,
      director: data.director,
      place: data.place,
      kilometer: +data.kilometer,
      machineID: mid,
      disc: data.disc
    };
    addReportDriver(items);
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
          title: "ثبت کارکرد"
        })
      );
    }
  }, [isError]);
  return (
    <ScrollView style={styles.wrap} showsHorizontalScrollIndicator={false}>
      <View
        style={{
          gap: 10,
          justifyContent: "center",

          width: "100%"
        }}
      >
        <View>
          <GroupBox lable="تاریخ">
            <PersianDatePicker
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
          </GroupBox>
          <GroupBox lable="ساعت شروع">
            <TimePickerInput setTime={setSTime} time={stime} />
          </GroupBox>
          <GroupBox lable="ساعت پایان">
            <TimePickerInput setTime={setETime} time={etime} />
          </GroupBox>
        </View>
        <Label lable={"کیلومتر فعلی"} type="caption" />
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
              placeHolder={"محل بکارگیری ماشین"}
              iconName={"dump-truck"}
              maxLength={100}
              errorType={errors.place && "empty"}
              error_message={TextContain.error.empty}
              textAlign="right"
              keyboardType="default"
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="place"
        />
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              style={{ width: "100%" }}
              placeHolder={"نام مسئول / کارفرما"}
              maxLength={60}
              iconName={"account-supervisor"}
              errorType={errors.director && "empty"}
              error_message={TextContain.error.empty}
              textAlign="right"
              keyboardType="default"
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="director"
        />
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              style={{ width: "100%" }}
              placeHolder={"شرح کار"}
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

export default AddReportDriver;

const styles = StyleSheet.create({
  wrap: {
    flex: 1
  }
});
