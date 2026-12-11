import { IAcceptForm, ResultOfAccept } from "@/interface/repair_item.interface";
import { ISubGroup } from "@/interface/request.interface";
import React from "react";
import { KeyboardAvoidingView, StyleSheet, View } from "react-native";
import Label from "./Label";
import SelcectItem from "./SelcectItem";

type Props = {
  items: ISubGroup;
  setDataItems: React.Dispatch<React.SetStateAction<IAcceptForm>>;
  rows: any[];
  rowData: ResultOfAccept | undefined;
};

const AddcheckForm = ({ items, setDataItems, rows, rowData }: Props) => {
  return (
    <KeyboardAvoidingView
      behavior="position"
      keyboardVerticalOffset={100}
      style={styles.container}
    >
      <View
        style={{
          flexDirection: "row",
          width: "100%"
        }}
      >
        <Label lable={items.name} type="subheader" stl={{ fontSize: 16 }} />
      </View>
      {rows.map((item, index) => {
        const data = rowData?.type === item.title ? rowData : undefined;
        return (
          <SelcectItem
            rowData={data}
            key={item.id}
            title={item.title}
            disable={item.disable}
            setDataItems={setDataItems}
            id={item.id}
            iditem={items._id || ""}
          />
        );
      })}
    </KeyboardAvoidingView>
  );
};

export default AddcheckForm;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 3
  }
});
