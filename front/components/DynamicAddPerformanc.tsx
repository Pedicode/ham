import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { LCSOLVEProblemAdmin } from "@/interface/common.i";
import Icon from "@expo/vector-icons/FontAwesome6";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Input from "./Input";

type Props = {
  SetAddItem: React.Dispatch<React.SetStateAction<number[]>>;
  index: number;
  SetItems: React.Dispatch<React.SetStateAction<LCSOLVEProblemAdmin>>;
  type: "reasonProblem" | "waysProblem";
  title?: string;
};

const DynamicAddPerformanc = ({
  SetAddItem,
  index,
  SetItems,
  type,
  title
}: Props) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: title || ""
    }
  });
  const [action, setAction] = useState("plus");
  const onSubmit = (data: any) => {
    switch (action) {
      case "plus":
        SetAddItem((prev) => [...prev, index]);
        type == "reasonProblem"
          ? SetItems((prev) => ({
              ...prev,
              reasonProblem: [...prev.reasonProblem, data.name]
            }))
          : SetItems((prev) => ({
              ...prev,
              waysProblem: [...prev.waysProblem, data.name]
            }));

        setAction(() => "minus");
        break;
      case "minus":
        SetAddItem((prev) => {
          const some = prev.filter((item) => item !== index);
          return some;
        });
        type == "reasonProblem"
          ? SetItems((prev) => ({
              ...prev,
              reasonProblem: prev.reasonProblem.filter(
                (item) => item !== data.name
              )
            }))
          : SetItems((prev) => ({
              ...prev,
              waysProblem: prev.waysProblem.filter((item) => item !== data.name)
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
    if (title) {
      setAction(() => "minus");
    }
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

export default DynamicAddPerformanc;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    marginVertical: 2
  }
});
