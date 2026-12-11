import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IChekListForm } from "@/interface/request.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { RootState } from "@/redux/store";
import {
  useAddAcceptListFormMutation,
  useAddVisitListFormMutation,
  useGetAllMachineTypeQuery
} from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Buttom";
import DynamicAdd from "./DynamicAdd";
import Input from "./Input";
import Label from "./Label";

interface Props {
  type: "visitform" | "acccepfrom";
}

const AddAcceptForm = ({ type }: Props) => {
  const { data: GetAllMAchineType } = useGetAllMachineTypeQuery();
  const profile = useSelector((state: RootState) => state.profile);
  const [addItem, SetAddItem] = useState<number[]>([1]);
  const [addMachine, SetAddMachine] = useState<string[]>([]);
  const [Items, SetItems] = useState<IChekListForm>({
    repairManagerId: profile._id,
    sugroup: [],
    title: ""
  });
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      title: ""
    }
  });
  const dispatch = useDispatch();
  const [addAcceptListForm, { isLoading, error, isSuccess, reset }] =
    useAddAcceptListFormMutation({
      fixedCacheKey: "addAccept"
    });
  const [
    AddVisitLisForm,
    {
      isLoading: isLoading2,
      error: error2,
      isSuccess: isSuccess2,
      reset: reset2
    }
  ] = useAddVisitListFormMutation({
    fixedCacheKey: "addvsiit"
  });

  const pressMachineHandler = (name: string) => {
    const isExist = addMachine.some((item) => item === name);

    isExist
      ? SetAddMachine((prev) => prev.filter((item) => item !== name))
      : SetAddMachine((prev) => [...prev, name]);
  };
  const pressGetItem = (data: any) => {
    if (addMachine.length == 0) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "حداحقل یک ماشین انتخاب کنید",
          icon: "face-meh",
          title: "ماشین"
        })
      );
      return null;
    }
    if (Items.sugroup.length > 0) {
      type === "acccepfrom" ? addAcceptListForm(Items) : AddVisitLisForm(Items);
    } else {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "حداحقل یک آیتم اضافه کنید",
          icon: "face-meh",
          title: "آیتم"
        })
      );
    }
  };

  useEffect(() => {
    if (watch("title"))
      SetItems((prev) => ({ ...prev, title: watch("title") }));
  }, [watch("title")]);

  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
    }
  }, [isSuccess]);
  useEffect(() => {
    if (isLoading2) {
      reset();
      router.dismiss();
    }
  }, [isSuccess2]);
  return (
    <View style={styles.container}>
      <Label
        lable={"انتخاب ماشین"}
        type="caption"
        stl={{
          top: 10
        }}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {GetAllMAchineType?.map((item, index) => {
          const isSelect = addMachine.some((d) => d === item.name);
          return (
            <TouchableOpacity
              key={item._id?.toString()}
              style={{ alignItems: "center", marginHorizontal: 5 }}
              onPress={() => pressMachineHandler(item.name)}
            >
              <Icon name="truck-monster" size={32} color={Colors.dark.black} />
              {isSelect && (
                <View style={{ position: "absolute" }}>
                  <Icon
                    name="check"
                    size={32}
                    color={Colors.dark.machine_back_own}
                  />
                </View>
              )}
              <Label
                lable={item.name}
                type="subheader"
                stl={{
                  fontSize: 14,
                  top: -5
                }}
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      {addMachine.length > 0 ? (
        <>
          <Label lable="عنوان آیتم" type="caption" />

          <Controller
            control={control}
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                valueState={onChange}
                placeHolder={"مثال : قطعات مکانیکی و هیدرولیکی"}
                iconName={"car-brake-abs"}
                autoFocus={false}
                errorType={errors.title && "empty"}
                error_message={TextContain.error.empty}
              />
            )}
            name="title"
          />

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ maxHeight: 300 }}
          >
            <Label lable="زیر آیتم" type="caption" />

            {addItem.map((_, index) => {
              return (
                <DynamicAdd
                  key={`item_${index}`}
                  SetItems={SetItems}
                  SetAddItem={SetAddItem}
                  index={index}
                  addMachine={addMachine}
                />
              );
            })}
          </ScrollView>
        </>
      ) : null}
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Button
          title={"ثبت آیتم"}
          onPress={handleSubmit(pressGetItem)}
          style={{ borderRadius: 13 }}
          loader={isLoading || isLoading2}
        />
      </View>
    </View>
  );
};

export default AddAcceptForm;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    top: -20,
    gap: 10,
    paddingHorizontal: 20,
    ...getRTLStyle()
  }
});
