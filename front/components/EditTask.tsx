import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { TypeTask } from "@/interface/request.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { useEditTaskMutation } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { displayError } from "@/util/errror_api";
import { Pdate } from "@/util/pDate";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import PersianDatePicker from "./DataPicker";
import GroupBox from "./GroupBox";
import Input from "./Input";
import Label from "./Label";

type Props = {
  item: any;
  typetaskItem: TypeTask;
};
const pDate = new Pdate();
const EditTask = ({ item, typetaskItem }: Props) => {
  const dispatch = useDispatch();

  const [showCallender, setShowCallender] = React.useState(true);
  const [selectedDateEng, setSelectedDateEng] = useState<string>("");

  const [onclick, setOnclick] = React.useState(true);
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    defaultValues: {
      task: item.task,
      typetask: typetaskItem,
      date: item.date
    }
  });
  const typeTask = watch("typetask");
  const [editTask, { isError, isLoading, isSuccess, error, reset }] =
    useEditTaskMutation({ fixedCacheKey: "edit_task" });
  useEffect(() => {
    if (typeTask === TypeTask.Roteen) {
      setShowCallender(() => false);
    } else {
      setShowCallender(() => true);
    }
    if (typeTask === TypeTask.TODAY) {
      setOnclick(() => false);
    } else {
      setOnclick(() => true);
    }
  }, [typeTask]);
  const onSubmit = (data: any) => {
    let items: any;
    items = {
      date: data.date,
      dateen: selectedDateEng,
      typetask: data.typetask,
      task: data.task,
      _id: item._id,
      action: "edit"
    };
    editTask(items);
  };
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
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
          title: "خطا"
        })
      );
    }
  }, [isError]);
  const deleteHamdler = () => {
    let items: any;
    items = {
      _id: item._id,
      action: "delete"
    };

    editTask(items);
  };
  return (
    <View style={styles.container}>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <View
            style={{
              width: "100%",
              justifyContent: "center",
              alignItems: "flex-end",
              ...getRTLStyle()
            }}
          >
            {errors.typetask ? (
              <Label
                lable="نوع وظیفه را وارد کنید"
                type="caption"
                stl={{ color: Colors.dark.error, fontSize: 10 }}
              />
            ) : null}
            <Label lable="*نوع وظیفه" type="caption" />
            <View
              style={{
                width: "100%",
                borderRadius: 8,
                backgroundColor: Colors.dark.input_back,
                ...getShadowStyle(),
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderColor: Colors.dark.bordr_or,
                borderStyle: "dashed",
                flexDirection: "row-reverse",
                paddingHorizontal: 10,
                alignItems: "center"
              }}
            >
              <Picker
                style={{
                  width: "100%",
                  backgroundColor: Colors.dark.background,
                  padding: 10,
                  fontFamily: "Shabnam"
                }}
                itemStyle={{
                  fontFamily: "Shabnam",
                  backgroundColor: Colors.dark.background
                }}
                placeholder="نوع وظیفه را انتخاب کنید"
                selectedValue={value}
                onValueChange={onChange}
                mode="dropdown"
              >
                <Picker.Item label="امروز" value={TypeTask.TODAY} />
                <Picker.Item label="برحسب تاریخ" value={TypeTask.CALLENDER} />
                <Picker.Item label="روتین" value={TypeTask.Roteen} />
              </Picker>
            </View>
          </View>
        )}
        name="typetask"
      />
      {showCallender ? (
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <GroupBox lable="تاریخ">
              <PersianDatePicker
                onClick={onclick}
                setSelectedDateEng={setSelectedDateEng}
                visibleStd={typeTask === TypeTask.CALLENDER ? true : false}
                selectedDate={value}
                setSelectedDate={onChange}
              />
            </GroupBox>
          )}
          name="date"
        />
      ) : (
        <Label type="subheader" lable={pDate.getPdateAlfaFormat()} />
      )}
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            value={value}
            valueState={onChange}
            autoCapitalize="none"
            keyboardType="default"
            maxLength={130}
            placeHolder={"شرح وظیفه را وارد کنید"}
            iconName={"account"}
            autoFocus={true}
            multiline={true}
            numberOfLines={4}
            errorType={errors.task && "empty"}
            error_message={TextContain.error.empty}
          />
        )}
        name="task"
      />

      <View style={styles.btn}>
        <Button
          title="ویرایش"
          onPress={handleSubmit(onSubmit)}
          width={"45%"}
          style={{ backgroundColor: Colors.dark.back_blue }}
        />
        <Button
          title="حذف"
          onPress={deleteHamdler}
          width={"45%"}
          style={{ backgroundColor: Colors.dark.error }}
        />
      </View>
    </View>
  );
};

export default EditTask;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    ...getRTLStyle()
  },
  btn: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 20
  }
});
