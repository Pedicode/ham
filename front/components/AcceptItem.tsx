import { ISubGroup } from "@/interface/request.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useModifyAcceprFrmTypeMutation } from "@/services/repairmangApi";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import AddItemAccept from "./AddItemAccept";
import Confirm from "./Confirm";
import SubItemAccept from "./SubItemAccept";

type Props = {
  items: ISubGroup[];
  idsection: string;
  onModify: ReturnType<typeof useModifyAcceprFrmTypeMutation>[0];
  onReset: () => void;
  isSuccess: boolean;
};

const AcceptItem = ({
  idsection,
  items,
  onModify,
  onReset,
  isSuccess
}: Props) => {
  const dispatch = useDispatch();

  const editItem = (data: any) => {
    dispatch(
      setSelectBox({
        content: (
          <AddItemAccept
            id={idsection}
            subId={data._id}
            isSuccess={isSuccess}
            onReset={onReset}
            name={data.name}
            typeMachine={""}
            action={actionHandler}
          />
        ),
        title: "ویرایش",
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const actionHandler = (data: any) => {
    const fileds = {
      ...data,
      action: "update_sub_item"
    };
    onModify(fileds);
  };
  const deleteItem = (data: any) => {
    dispatch(
      setSelectBox({
        title: "خذف ایتم",
        content: <Confirm ConfirmHandler={() => confirm(data._id)} />,
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const confirm = (id: string) => {
    const itemDelete = {
      id: idsection,
      subId: id,
      action: "delete_sub_item"
    };
    onModify(itemDelete);
  };
  return (
    <View style={styles.container}>
      {items.map((item, index) => {
        return (
          <SubItemAccept
            key={item._id?.toString()}
            items={item}
            editItem={editItem}
            deleteItem={deleteItem}
          />
        );
      })}
    </View>
  );
};

export default AcceptItem;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 10
  }
});
