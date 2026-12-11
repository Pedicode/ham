import {
  Activiation,
  IReapirItemRequest,
  TypeUser
} from "@/interface/repair_item.interface";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet, Switch, View } from "react-native";
import Input from "./Input";
import Label from "./Label";

type Props = {
  id: string;
  title: string;
  setDataForm: React.Dispatch<React.SetStateAction<IReapirItemRequest>>;
  userRequest: TypeUser;
  status: Activiation;
  disabled?: boolean;
  setDisable?: React.Dispatch<React.SetStateAction<boolean>>;
};

const ItemAddRequest = ({
  title,
  id,
  setDataForm,
  userRequest,
  status,
  disabled = false,
  setDisable
}: Props) => {
  const [select, setSelect] = useState(false);
  const [description, setDescription] = useState("");
  const [debouncedDescription, setDebouncedDescription] = useState("");

  const toggleSwitch = () => {
    id === "-1" && setDisable && setDisable(() => !select);

    setSelect((previousState) => !previousState);
  };
  useEffect(() => {
    setSelect(() => disabled);
  }, [disabled]);
  // Debounce the description updates
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedDescription(description);
    }, 300); // 300ms debounce delay

    return () => {
      clearTimeout(handler);
    };
  }, [description]);

  // Handle form data updates when `select` or `debouncedDescription` changes
  useEffect(() => {
    if (select && id !== "-1") {
      setDataForm((prev) => ({
        ...prev,
        items: [
          ...prev.items.filter((item) => item.id !== id), // Remove old entry if exists
          {
            name: title,
            id: id,
            status,
            description: debouncedDescription,
            userRequest: userRequest
          }
        ]
      }));
    } else {
      setDataForm((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.id !== id)
      }));
    }
  }, [select, debouncedDescription]);

  return (
    <View style={styles.contaner}>
      <View style={styles.switch_form}>
        <Switch
          trackColor={{
            false: "#767577",
            true: "#0B9883"
          }}
          thumbColor={select ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={select}
          disabled={id === "-1" ? false : disabled}
        />
        <Label lable={title} type="caption" stl={{ fontSize: 16 }} />
      </View>
      {select && !disabled && id !== "-1" ? (
        <Input
          value={description}
          valueState={setDescription}
          placeHolder={"توضیحات"}
          iconName={"check"}
          autoFocus={false}
          keyboardType="default"
          autoCapitalize={"none"}
          errorType={"none"}
          maxLength={200}
          multiline={true}
          selectTextOnFocus={false}
          numberOfLines={3}
        />
      ) : null}
    </View>
  );
};

export default ItemAddRequest;

const styles = StyleSheet.create({
  switch_form: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  contaner: {
    paddingVertical: Platform.OS === "web" ? 10 : 0
  }
});
