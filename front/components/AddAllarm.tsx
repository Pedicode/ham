import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IAllarm, TypeAllarmStatuse } from "@/interface/alarm.i";
import { useAddAlarmMutation } from "@/services/alarm";
import { getRTLStyle } from "@/ui/rtl";
import { convertJalaliToGregorianDateWithTime } from "@/util/date";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Platform, ScrollView, StyleSheet } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import Button from "./Buttom";
import PersianDatePicker from "./DataPicker";
import GroupBox from "./GroupBox";
import Input from "./Input";
import { useNotification } from "./NotificationProvider";
import TimePickerInput from "./TimePickerInput";
type Props = {};

const AddAllarm = (props: Props) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedDateEn, setSelectedDateEn] = useState(new Date().toString());
  const [description, setDescription] = useState("");
  const [typeAlarm, setTypeAlarm] = useState<TypeAllarmStatuse>(
    TypeAllarmStatuse.UNKNOWN
  );
  const { sendNotificationSchajudel } = useNotification();
  const [time, setTime] = useState<Date>(new Date());
  const [openSubmit, setOpenSubmit] = useState(true);
  const [openPickerTime, setOpenPickerTime] = useState(false);
  const onclose = () => {
    setOpenPickerTime(() => false);
  };
  const [addAlarm, { isLoading, isSuccess, reset, error }] =
    useAddAlarmMutation({
      fixedCacheKey: "addAlarm"
    });
  const onSubmit = () => {
    if (typeAlarm === "datetime" && selectedDate) {
      const resultDate = convertJalaliToGregorianDateWithTime(
        selectedDate,
        time
      );
      const data: IAllarm = {
        uid: "",
        date: resultDate?.toString(),
        time: time.toLocaleString(),
        dateen: selectedDateEn,
        message: description,
        type: typeAlarm
      };
      Platform.OS !== "web" &&
        resultDate &&
        sendNotificationSchajudel(
          "پیام هشدار هام",
          description,
          "TargetScreen",
          resultDate.toString(),
          "claender"
        );
      addAlarm(data);
    } else if (typeAlarm === "daily") {
      const data: IAllarm = {
        uid: "",
        time: time.toLocaleString(),
        message: description,
        type: typeAlarm
      };

      Platform.OS !== "web" &&
        sendNotificationSchajudel(
          "پیام هشدار هام",
          description,
          "TargetScreen",
          time.toLocaleString().split(" ")[1],
          "daily"
        );
      addAlarm(data);
    }
  };

  useEffect(() => {
    description.length > 3
      ? setOpenSubmit(() => false)
      : setOpenSubmit(() => true);
  }, [description]);
  useEffect(() => {
    if (isSuccess) {
      setTypeAlarm(TypeAllarmStatuse.UNKNOWN);
      setDescription("");
      setSelectedDate("");
      setTime(new Date());
      reset();
      router.back();
    }
  }, [isLoading, isSuccess]);
  return (
    <ScrollView style={styles.containert} showsVerticalScrollIndicator={false}>
      <GroupBox lable="نوع هشدار" style={{ ...getRTLStyle() }}>
        <Picker
          style={{
            width: "100%",
            height: 50,
            backgroundColor: Colors.dark.background,
            fontFamily: "Shabnam"
          }}
          itemStyle={{
            fontFamily: "Shabnam",
            backgroundColor: Colors.dark.background
          }}
          placeholder="نوع هشدار را انتخاب کنید"
          selectedValue={typeAlarm}
          onValueChange={setTypeAlarm}
          mode="dialog"
        >
          <Picker.Item label="نوع هشدار را انتخاب کنید" value="" enabled />
          <Picker.Item label="بر حسب زمان" value="datetime" />
          <Picker.Item label="روزانه سر ساعت" value="daily" />
        </Picker>
      </GroupBox>

      {typeAlarm === "datetime" ? (
        <>
          <GroupBox lable="تاریخ">
            <PersianDatePicker
              selectedDate={selectedDate}
              setSelectedDateEng={setSelectedDateEn}
              setSelectedDate={setSelectedDate}
            />
          </GroupBox>
          <GroupBox lable="ساعت">
            <TimePickerInput setTime={setTime} time={time} />
          </GroupBox>
        </>
      ) : typeAlarm === "daily" ? (
        <GroupBox lable="ساعت">
          <TimePickerInput setTime={setTime} time={time} />
        </GroupBox>
      ) : null}
      {typeAlarm ? (
        <GroupBox lable="پیام هشدار">
          <Input
            value={description}
            valueState={setDescription}
            placeHolder={"متن ..."}
            iconName={"message-processing"}
            autoFocus={false}
            keyboardType="default"
            autoCapitalize={"none"}
            errorType={"none"}
            maxLength={200}
            multiline={true}
            textAlign="right"
            error_message={TextContain.error.empty}
            numberOfLines={10}
          />
        </GroupBox>
      ) : null}
      <Animated.View
        style={{ justifyContent: "center", alignItems: "center" }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={"ثبت هشدار"}
          onPress={onSubmit}
          disable={openSubmit}
          style={{ flexDirection: "row", borderRadius: 13 }}
          loader={false}
          image={require("@/assets/images/aralm.png")}
        />
      </Animated.View>
    </ScrollView>
  );
};

export default AddAllarm;

const styles = StyleSheet.create({
  containert: {
    flex: 1
  }
});
