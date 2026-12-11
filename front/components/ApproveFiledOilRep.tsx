import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { setNotification } from "@/redux/slices/notification.slice";
import { useModifyOilMutation } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import Input from "./Input";
import Label from "./Label";

type Props = {
  item?: any;
  oilId: string;
  optId: string;
};

const ApproveFiledOilRep = ({ item, oilId, optId }: Props) => {
  const [fee, setFee] = useState(0);
  const [goods, setGoods] = useState(item?.nameGoods ? item.nameGoods : "");
  const dispatch = useDispatch();
  const [modifyOil, { isError, isLoading, isSuccess, reset, error }] =
    useModifyOilMutation({ fixedCacheKey: "modify-oil" });
  const onSubmit = () => {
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
    const data = {
      idOil: oilId,
      idOpt: optId,
      idService: item._id,
      fee: fee.toString().replaceAll(",", ""),
      nameGoods: goods
    };
    modifyOil(data);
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
      router.back();
    }
  }, [error, isSuccess]);
  return (
    <View style={styles.container}>
      <View style={styles.group}>
        <Label lable="نام کالا" type="caption" />
        <Input
          value={goods}
          valueState={setGoods}
          placeHolder={"نام محصولی که استفاده کرده اید"}
          iconName={"oil"}
          selectTextOnFocus={true}
          multiline={true}
          keyboardType="default"
          errorType={"none"}
          maxLength={150}
          error_message={TextContain.error.empty}
        />
      </View>
      <View style={styles.group}>
        <Label lable="قیمت" type="caption" />
        <Input
          value={fee.toString()}
          valueState={setFee}
          placeHolder={"قیمت سرویس"}
          iconName={"currency-rial"}
          curency
          keyboardType="decimal-pad"
          autoCapitalize={"none"}
          errorType={"none"}
          error_message={TextContain.error.empty}
        />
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
          title={"ثبت سرویس"}
          onPress={onSubmit}
          style={{ borderRadius: 13 }}
          loader={isLoading}
        />
      </Animated.View>
    </View>
  );
};

export default ApproveFiledOilRep;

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
  }
});
