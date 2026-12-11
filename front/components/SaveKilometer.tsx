import { TextContain } from "@/constants/TextContain";
import { IModifyKilometer } from "@/interface/diver.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useModifyKilometerMutation } from "@/services/driverApi";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import Input from "./Input";

type Props = {
  previousKilometer: string;
  machineID: string;
};

const SaveKilometer = ({ previousKilometer, machineID }: Props) => {
  const [kilometer, setKilometer] = useState("");
  const dispatch = useDispatch();
  const [modifyKilometer, { isLoading, isError, isSuccess, reset }] =
    useModifyKilometerMutation({
      fixedCacheKey: "modyfy-kilometer"
    });

  const onSubmit = () => {
    const item: IModifyKilometer = {
      kilometer,
      machineID
    };
    modifyKilometer(item);
    //TODO: send kilometer to server
  };
  useEffect(() => {
    setKilometer(() => previousKilometer);
  }, []);
  useEffect(() => {
    if (isSuccess) {
      dispatch(
        setSelectBox({
          content: "",
          descript: "",
          title: ""
        })
      );
      reset();
      router.dismiss();
    }
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          width: "100%",
          justifyContent: "center",
          alignItems: "center"
        }}
        entering={
          Platform.OS !== "web"
            ? FadeInUp.duration(500).easing(Easing.ease)
            : undefined
        }
      >
        <Input
          value={kilometer}
          style={{ width: "100%" }}
          valueState={setKilometer}
          placeHolder={"کیلومتر"}
          iconName={"gauge"}
          autoFocus={true}
          selectTextOnFocus={true}
          keyboardType="decimal-pad"
          errorType={"none"}
          maxLength={30}
          error_message={TextContain.error.empty}
        />
      </Animated.View>

      <Animated.View
        style={{ justifyContent: "center", alignItems: "center" }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={"ثبت کیلومتر"}
          onPress={onSubmit}
          style={{ borderRadius: 13 }}
          loader={isLoading}
        />
      </Animated.View>
    </View>
  );
};

export default SaveKilometer;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    width: "100%",
    paddingHorizontal: 10,
    gap: 10
  }
});
