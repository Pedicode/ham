import { IRepairment } from "@/interface/request.interface";
import React, { useEffect, useState } from "react";
import { StyleSheet, Switch, View } from "react-native";
import { DeliveryItemRespose } from "./AddDeliver";
import Input from "./Input";
import Label from "./Label";

type Props = {
  items: IRepairment;
  setListValue: React.Dispatch<React.SetStateAction<DeliveryItemRespose>>;
};

const DeliveryItemForm = ({ items, setListValue }: Props) => {
  const [select, setSelect] = useState(true);
  const [reason, setReason] = useState("");

  const toggleSwitch = () => {
    setSelect((prev) => !prev);
  };
  useEffect(() => {
    if (select) {
      setListValue((prev) => ({
        ...prev,
        listAcceptItemRepaired: [
          ...prev.listAcceptItemRepaired,
          {
            accept: select,
            description: items.title,
            idReqpaird: items._id,
            sescription: reason
          }
        ]
      }));
    } else {
      setListValue((prev) => {
        const newList = prev.listAcceptItemRepaired.filter(
          (item) => item.idReqpaird !== items._id
        );
        return {
          ...prev,
          listAcceptItemRepaired: newList
        };
      });
      setReason(() => "");
    }
  }, [select]);
  return (
    <View style={styles.container}>
      <View style={styles.wrap}>
        <View>
          <Label lable={items.title} type="caption" />
          {items.description && (
            <Label lable={items.description} type="subheader" />
          )}
        </View>
        <Switch
          trackColor={{
            false: "#767577",
            true: "#0B9883"
          }}
          thumbColor={select ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={select}
        />
      </View>
      {!select && (
        <Input
          value={reason}
          valueState={setReason}
          placeHolder={"دلیل عدم تایید را وارد کنید"}
          iconName={"account-cancel"}
          autoFocus={false}
          textAlign="right"
          multiline
          numberOfLines={4}
          autoCapitalize="none"
          selectTextOnFocus={false}
        />
      )}
    </View>
  );
};

export default DeliveryItemForm;

const styles = StyleSheet.create({
  container: {
    width: "100%"
  },
  wrap: {
    width: "100%",
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10
  }
});
