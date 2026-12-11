import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { LCSKeep } from "@/interface/common.i";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddServiceLearningAdminMutation } from "@/services/adminApi";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  SlideInDown,
  SlideInLeft
} from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import DynamicAddService from "./DynamicAddService";
import Input from "./Input";
import Label from "./Label";

type Props = {
  setAdd: React.Dispatch<React.SetStateAction<boolean>>;
  item?: LCSKeep;
};
export type TListAdd = {
  id: number;
  name: string;
};
const AddServicesLearningAdmin = ({ setAdd, item }: Props) => {
  const [showAdd, setShowAdd] = useState(false);
  const [addItem, SetAddItem] = useState<number[]>([0]);
  const [Items, SetItems] = useState<LCSKeep>({
    howDoneService: item ? item.howDoneService : [],
    typeService: item?.typeService || ""
  });

  useEffect(() => {
    if (item) {
      SetAddItem(() =>
        Array.from({ length: item.howDoneService.length }, (_, i) => i + 1)
      );
      SetItems((prev) => ({ ...prev, _id: item._id }));
    }
  }, [item]);
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    defaultValues: {
      typeService: item?.typeService || ""
    }
  });
  useEffect(() => {
    if (watch("typeService") !== "") {
      setShowAdd(() => true);
      SetItems((prev) => ({
        ...prev,
        typeService: watch("typeService")
      }));
    } else {
      SetItems((prev) => ({
        howDoneService: [],
        typeService: ""
      }));
      SetAddItem(() => [1]);
      setShowAdd(() => false);
    }
  }, [watch("typeService")]);
  const [
    addServiceLearningAdmin,
    { isLoading, isSuccess, error, isError, reset: serviceReset }
  ] = useAddServiceLearningAdminMutation({
    fixedCacheKey: "addServiceLearningAdmin"
  });
  const onSubmit = () => {
    if (item && item._id) {
      const data = {
        ...Items,
        action: "update"
      };
      addServiceLearningAdmin(data);
    } else addServiceLearningAdmin(Items);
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
      serviceReset();
      setAdd(() => true);
      router.back();
    }
  }, [isError, isSuccess]);
  return (
    <View style={styles.container}>
      <Animated.View
        entering={SlideInLeft.duration(400).easing(Easing.ease)}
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
              placeHolder={"لطفا نوع آموزش سرویس را بنویسید."}
              iconName={"car-wrench"}
              autoFocus={false}
              errorType={errors.typeService && "empty"}
              error_message={TextContain.error.empty}
            />
          )}
          name="typeService"
        />
      </Animated.View>
      {showAdd ? (
        <Animated.View entering={SlideInDown.duration(600).easing(Easing.ease)}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ maxHeight: 300 }}
          >
            <Label lable="زیر آیتم" type="caption" />
            {item ? (
              <DynamicAddService
                key={`addItem_${1}`}
                SetItems={SetItems}
                SetAddItem={SetAddItem}
                index={0}
              />
            ) : null}
            {addItem.map((_, index) => {
              return (
                <DynamicAddService
                  key={`item_${index}`}
                  SetItems={SetItems}
                  SetAddItem={SetAddItem}
                  title={item ? item.howDoneService[index] : ""}
                  index={index}
                />
              );
            })}
          </ScrollView>
        </Animated.View>
      ) : null}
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

export default AddServicesLearningAdmin;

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
