import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { LCSKeep } from "@/interface/common.i";
import Icon from "@expo/vector-icons/FontAwesome6";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Input from "./Input";

type Props = {
  SetAddItem: React.Dispatch<React.SetStateAction<number[]>>;
  index: number;
  SetItems: React.Dispatch<React.SetStateAction<LCSKeep>>;
  title?: string;
};

const DynamicAddService = ({ SetAddItem, index, SetItems, title }: Props) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: title ? title : ""
    }
  });
  const [action, setAction] = useState("plus");
  const onSubmit = (data: any) => {
    switch (action) {
      case "plus":
        SetAddItem((prev) => [...prev, index]);
        SetItems((prev) => ({
          ...prev,
          howDoneService: [...prev.howDoneService, data.name]
        }));
        setAction(() => "minus");
        break;
      case "minus":
        SetAddItem((prev) => {
          const some = prev.filter((item) => item !== index);
          return some;
        });
        SetItems((prev) => ({
          ...prev,
          howDoneService: prev.howDoneService.filter(
            (item) => item !== data.name
          )
        }));
        setValue("name", "");
        setAction(() => "plus");
        break;
      default:
        break;
    }
    // SetAddItem((prev) => [...prev, 1]);
  };
  useEffect(() => {
    if (title) setAction(() => "minus");
  }, [title]);
  return (
    <View style={styles.container}>
      <View style={{ width: "88%" }}>
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"آیتم جدید"}
              iconName={"bookmark-plus"}
              autoFocus={false}
              multiline
              numberOfLines={3}
              errorType={errors.name && "empty"}
              textAlign="right"
              error_message={TextContain.error.empty}
            />
          )}
          name="name"
        />
      </View>
      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        style={{
          justifyContent: "center",
          alignItems: "center",
          width: "12%",
          borderTopLeftRadius: 12,
          borderBottomLeftRadius: 12,
          backgroundColor: Colors.dark.background
        }}
      >
        <Icon name={action} size={32} color={Colors.dark.header} />
      </TouchableOpacity>
    </View>
  );
};

export default DynamicAddService;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    marginVertical: 2
  }
});
