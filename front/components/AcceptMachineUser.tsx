import { IAcceptForm, ResultOfAccept } from "@/interface/repair_item.interface";
import { IChekListForm } from "@/interface/request.interface";
import { getRTLStyle } from "@/ui/rtl";
import React, { useEffect } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import AddcheckForm from "./AddcheckForm";
import Label from "./Label";

type Props = {
  items: IChekListForm;
  setDataItems: React.Dispatch<React.SetStateAction<IAcceptForm>>;
  acceptRequest: ResultOfAccept[] | undefined;
};
const rows = [
  { id: "row_1", title: "in", disable: false },
  { id: "row_2", title: "out", disable: true }
];
const AcceptMachineUser = ({ items, setDataItems, acceptRequest }: Props) => {
  useEffect(() => {
    if (items) {
      items.sugroup.forEach((element, index) => {
        setDataItems((prev) => ({
          ...prev,
          result: [
            ...prev.result,
            {
              title: element.name,
              id: element._id,
              status: "",
              description: "",
              type: ""
            }
          ]
        }));
      });
    }
  }, [items]);
  useEffect(() => {
    if (acceptRequest && acceptRequest?.length > 0) {
      const isIn = acceptRequest.some((d) => d.type === "in");
      if (isIn) {
        rows[0].disable = true;
        rows[1].disable = false;
      } else {
        rows[0].disable = true;
        rows[1].disable = false;
      }
    }
  }, [acceptRequest]);
  return (
    <View style={styles.container}>
      <Label lable={items.title} type="caption" />
      <FlatList
        data={items.sugroup}
        keyExtractor={(item) => item._id!.toString()}
        renderItem={({ item, index }) => {
          return (
            <AddcheckForm
              rowData={acceptRequest ? acceptRequest[index] : undefined}
              items={item}
              setDataItems={setDataItems}
              rows={rows}
            />
          );
        }}
      />
    </View>
  );
};

export default AcceptMachineUser;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 5,
    marginVertical: 10,
    ...getRTLStyle()
  }
});
