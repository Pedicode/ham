import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { TextContain } from "@/constants/TextContain";
import Input from "./Input";
import Icon from "@expo/vector-icons/FontAwesome6";
import Colors from "@/constants/Colors";
import { IChekListForm } from "@/interface/request.interface";

type Props = {
  SetAddItem: React.Dispatch<React.SetStateAction<number[]>>;
  index: number;
  SetItems: React.Dispatch<React.SetStateAction<IChekListForm>>;
  addMachine: string[];
};

const DynamicAdd = ({ SetAddItem, index, SetItems, addMachine }: Props) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: ""
    }
  });
  const [action, setAction] = useState("plus");
  const onSubmit = (data: any) => {
    switch (action) {
      case "plus":
        SetAddItem((prev) => [...prev, index]);
        SetItems((prev) => ({
          ...prev,
          sugroup: [
            ...prev.sugroup,
            {
              name: data.name,
              typeMachine: addMachine
            }
          ]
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
          sugroup: prev.sugroup.filter((item) => item.name !== data.name)
        }));
        setValue("name", "");
        setAction(() => "plus");
        break;
      default:
        break;
    }
    // SetAddItem((prev) => [...prev, 1]);
  };
  useEffect(() => {}, []);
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
              placeHolder={"مثال : جک سبد به بوم"}
              iconName={"bookmark-plus"}
              autoFocus={false}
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

export default DynamicAdd;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    marginVertical: 2
  }
});
