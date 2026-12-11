import { TextContain } from "@/constants/TextContain";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import Button from "./Buttom";
import Input from "./Input";

type Props = {
  id: string;
  typeMachine: any;
  name?: string;
  subId?: string;
  action: (item: any) => void;
  onReset: () => void;
  isSuccess: boolean;
};

const AddItemAccept = ({
  id,
  typeMachine,
  action,
  onReset,
  isSuccess,
  subId,
  name
}: Props) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: name ? name : ""
    }
  });
  const onSubmit = (data: any) => {
    let filds: any;
    filds = {
      name: data.name,
      id: id
    };
    if (typeMachine.name) {
      (filds.typeMachine = [typeMachine.name]), action(filds);
    }
    if (subId) filds.subId = subId;
    action(filds);
  };
  useEffect(() => {
    if (isSuccess) {
      onReset();
      router.dismissTo("/selectbox");
    }
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            value={value}
            valueState={onChange}
            placeHolder={"عنوان آیتم"}
            iconName={"truck-plus"}
            autoFocus={false}
            errorType={errors.name && "empty"}
            error_message={TextContain.error.empty}
          />
        )}
        name="name"
      />
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Button
          title={"ثبت"}
          onPress={handleSubmit(onSubmit)}
          style={{ borderRadius: 13 }}
        />
      </View>
    </View>
  );
};

export default AddItemAccept;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 10,
    paddingHorizontal: 20,
    ...getRTLStyle()
  }
});
