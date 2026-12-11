import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { LCSOLVEProblem, LCSOLVEProblemAdmin } from "@/interface/common.i";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddPerLearningAdminMutation } from "@/services/adminApi";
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
import DynamicAddPerformanc from "./DynamicAddPerformanc";
import Input from "./Input";
import Label from "./Label";

type Props = { updateItem?: LCSOLVEProblem };
export type TListAdd = {
  id: number;
  name: string;
};
const AddPerformanchLearningA = ({ updateItem }: Props) => {
  const [showAdd, setShowAdd] = useState(false);
  const [addItem, SetAddItem] = useState<number[]>([1]);
  const [addItemSolve, SetAddItemSolve] = useState<number[]>([1]);
  const [Items, SetItems] = useState<LCSOLVEProblemAdmin>({
    reasonProblem:
      updateItem && updateItem.reasonProblem ? updateItem.reasonProblem : [],
    typeproblem:
      updateItem && updateItem.typeproblem ? updateItem.typeproblem : "",
    waysProblem:
      updateItem && updateItem.waysProblem ? updateItem.waysProblem : []
  });
  useEffect(() => {
    if (updateItem) {
      SetAddItem(() =>
        Array.from({ length: updateItem.reasonProblem.length }, (_, i) => i + 1)
      );
      SetAddItemSolve(() =>
        Array.from({ length: updateItem.waysProblem.length }, (_, i) => i + 1)
      );
    }
  }, [updateItem]);
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    defaultValues: {
      typeproblem:
        updateItem && updateItem.typeproblem ? updateItem.typeproblem : ""
    }
  });
  useEffect(() => {
    if (watch("typeproblem") !== "") {
      setShowAdd(() => true);
      SetItems((prev) => ({
        ...prev,
        typeproblem: watch("typeproblem")
      }));
    } else {
      SetItems((prev) => ({
        reasonProblem: [],
        waysProblem: [],
        typeproblem: ""
      }));
      SetAddItem(() => [1]);
      SetAddItemSolve(() => [1]);
      setShowAdd(() => false);
    }
  }, [watch("typeproblem")]);
  const [
    addPerLearningAdmin,
    { isLoading: isServiceLoading, isSuccess: isServiceSuccess, error, reset }
  ] = useAddPerLearningAdminMutation({
    fixedCacheKey: "addPerLearningAdmin"
  });
  const onSubmit = () => {
    let data: any;
    if (updateItem) {
      data = {
        _id: updateItem._id,
        action: "update",
        ...Items
      };
      addPerLearningAdmin(data);
    } else addPerLearningAdmin(Items);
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
      reset();
    }
    if (isServiceSuccess) {
      reset();
      router.back();
    }
  }, [error, isServiceSuccess]);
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
              errorType={errors.typeproblem && "empty"}
              error_message={TextContain.error.empty}
            />
          )}
          name="typeproblem"
        />
      </Animated.View>
      <ScrollView>
        {showAdd ? (
          <>
            <Animated.View
              entering={SlideInDown.duration(600).easing(Easing.ease)}
            >
              <Label lable="علت نقص" type="caption" />

              {addItem.map((_, index) => {
                return (
                  <DynamicAddPerformanc
                    key={`item_${index}`}
                    type="reasonProblem"
                    SetItems={SetItems}
                    title={updateItem?.reasonProblem[index]}
                    SetAddItem={SetAddItem}
                    index={index}
                  />
                );
              })}
              {updateItem ? (
                <DynamicAddPerformanc
                  type="reasonProblem"
                  SetItems={SetItems}
                  SetAddItem={SetAddItem}
                  index={0}
                />
              ) : null}
            </Animated.View>
            <Animated.View
              entering={SlideInDown.duration(600).easing(Easing.ease)}
            >
              <Label lable="راهکارهای رفع نقص" type="caption" />

              {addItemSolve.map((_, index) => {
                return (
                  <DynamicAddPerformanc
                    key={`item_${index}`}
                    type="waysProblem"
                    SetItems={SetItems}
                    title={updateItem?.waysProblem[index]}
                    SetAddItem={SetAddItemSolve}
                    index={index}
                  />
                );
              })}
              {updateItem ? (
                <DynamicAddPerformanc
                  type="waysProblem"
                  SetItems={SetItems}
                  SetAddItem={SetAddItem}
                  index={0}
                />
              ) : null}
            </Animated.View>
          </>
        ) : null}
      </ScrollView>
      <Animated.View entering={SlideInDown.duration(600).easing(Easing.ease)}>
        <Button
          title={TextContain.auth.reg.registery_title}
          style={{ top: Platform.OS !== "web" ? 15 : 20 }}
          onPress={handleSubmit(onSubmit)}
          loader={isServiceLoading}
        />
      </Animated.View>
    </View>
  );
};

export default AddPerformanchLearningA;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 20,
    gap: 30
  },
  row: {
    width: "100%"
  }
});
