import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IResponsSearchUID } from "@/interface/search.interface";
import { IServices } from "@/interface/technecian";
import { setNotification } from "@/redux/slices/notification.slice";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Switch, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import GetUsernameBySearch from "./GetUsernameBySearch";
import Input from "./Input";
import Label from "./Label";

type Props = {
  setServices: React.Dispatch<React.SetStateAction<IServices[]>>;
  kilometer: number;
  item?: any;
  count: number;
  setAllarm: React.Dispatch<React.SetStateAction<boolean>>;
  allarm: boolean;
};

const AddNewServicesOil = ({
  setServices,
  kilometer,
  item,
  count,
  setAllarm,
  allarm
}: Props) => {
  const [selectService, setSelectService] = useState<IResponsSearchUID>({
    _id: "",
    name: item?.service ? item.service : "",
    duration: item?.deline ? item.deline : 0
  });
  const [duration, setDuration] = useState(0);
  const dispatch = useDispatch();
  const [goods, setGoods] = useState(item?.nameGoods ? item.nameGoods : "");
  useEffect(() => {
    setDuration(() => selectService.duration || 0);
  }, [selectService]);
  const onSubmit = () => {
    if (!selectService.name) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا نوع سرویس  را وارد کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "انتخاب سرویس"
        })
      );
      return null;
    }
    if (!goods) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا نام کالا را وارد کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "نام کالا"
        })
      );
      return null;
    }
    if (item.nameGoods) {
      setServices((prev) => {
        prev[item.index].nameGoods = goods;
        prev[item.index].deline = duration;
        prev[item.index].needChange = +(kilometer + duration);
        return prev;
      });
    } else {
      setServices((preve) => [
        ...preve,
        {
          service: selectService.name || "کالایی نوشته نشده است",
          nameGoods: goods,
          deline: duration,
          needChange: +kilometer + +duration,
          allarmStatus: allarm ? "pending" : "disgranted"
        }
      ]);
    }

    router.back();
  };
  const ondelete = () => {
    setServices((prev) => prev.filter((_, i) => i !== item.index));
    router.back();
  };
  const toggleSwitch = () => {
    setAllarm((previousState) => !previousState);
  };
  return (
    <View style={styles.container}>
      <GetUsernameBySearch
        workshop={selectService.workshop || selectService.name || ""}
        search_title="انتخاب سرویس"
        setUsernameRepair={setSelectService}
        search_desc="نام سرویس را وارد کنید"
        type="listservice"
        disabled={item?.service ? true : false}
      />
      <View style={styles.group}>
        <Label lable="بازه تعویض" type="caption" />
        <Input
          value={duration.toString()}
          valueState={setDuration}
          placeHolder={"بازه تعویض"}
          iconName={"oil-temperature"}
          keyboardType="decimal-pad"
          autoCapitalize={"none"}
          errorType={"none"}
          error_message={TextContain.error.empty}
        />
      </View>
      <View style={styles.group}>
        <Label lable="نام کالا" type="caption" />
        <Input
          value={goods}
          valueState={setGoods}
          placeHolder={"نام محصولی که استفاده کرده اید"}
          iconName={"oil"}
          selectTextOnFocus={true}
          multiline={true}
          numberOfLines={2}
          keyboardType="default"
          errorType={"none"}
          maxLength={150}
          error_message={TextContain.error.empty}
        />
      </View>
      <View style={styles.switch_form}>
        <Switch
          trackColor={{
            false: "#767577",
            true: "#0B9883"
          }}
          thumbColor={allarm ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={allarm}
        />
        <Label lable="این سرویس شامل آلارم می باشد " type="subheader" />
      </View>
      <Animated.View
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: item?.service ? "row" : "column"
        }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={item?.nameGoods ? "ویرایش" : "ثبت سرویس"}
          onPress={onSubmit}
          width={item?.service ? "50%" : "100%"}
          style={{ borderRadius: 13 }}
          loader={false}
        />
        {item?.nameGoods ? (
          <Button
            title={"حذف"}
            width={item?.service ? "50%" : "100%"}
            onPress={ondelete}
            style={{ borderRadius: 13, backgroundColor: Colors.dark.error }}
            loader={false}
          />
        ) : null}
      </Animated.View>
    </View>
  );
};

export default AddNewServicesOil;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 10,
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 10
  },
  group: {
    gap: 10,
    ...getRTLStyle()
  },
  switch_form: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
});
