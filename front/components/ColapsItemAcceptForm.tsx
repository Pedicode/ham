import Colors from "@/constants/Colors";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useModifyAcceprFrmTypeMutation } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import AcceptItem from "./AcceptItem";
import AddItemAccept from "./AddItemAccept";
import Label from "./Label";

type Props = {
  onModify: ReturnType<typeof useModifyAcceprFrmTypeMutation>[0];
  item: any;
  selectMachine: any;
  onReset: () => void;
  isSuccess: boolean;
};

const ColapsItemAcceptForm = ({
  item,
  selectMachine,
  onModify,
  onReset,
  isSuccess
}: Props) => {
  const [colaps, setColaps] = useState(false);
  const dispatch = useDispatch();
  const colapsHandler = () => {
    setColaps((prev) => !prev);
  };

  const addNewItemHandler = (items: any) => {
    const data = {
      id: item._id,
      sugroup: {
        name: items.name,
        typeMachine: items.typeMachine
      },
      action: "add_sub_item"
    };
    onModify(data);
  };
  const addItemHandler = () => {
    dispatch(
      setSelectBox({
        content: (
          <AddItemAccept
            isSuccess={isSuccess}
            onReset={onReset}
            id={item._id}
            typeMachine={selectMachine}
            action={addNewItemHandler}
          />
        ),
        title: "آیتم جدید",
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const editItem = (id: string) => {
    dispatch(
      setSelectBox({
        content: (
          <AddItemAccept
            id={item._id}
            isSuccess={isSuccess}
            onReset={onReset}
            name={item.title}
            typeMachine={selectMachine}
            action={editItemHandler}
          />
        ),
        title: "ویرایش عنوان",
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const editItemHandler = (filds: any) => {
    const data = {
      id: item._id,
      title: filds.name,
      action: "update_title"
    };
    onModify(data);
  };
  return (
    <View
      key={item._id?.toString()}
      style={{
        ...getRTLStyle(),
        ...getShadowStyle(),
        marginVertical: 1,
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8
      }}
    >
      <View
        style={{
          backgroundColor: Colors.dark.back_strong_gray,
          paddingVertical: 20,
          flexDirection: "row",
          borderTopRightRadius: 8,
          borderTopLeftRadius: 8,
          justifyContent: "space-between",
          paddingHorizontal: 10,
          ...getShadowStyle()
        }}
      >
        <TouchableOpacity
          style={{ flexDirection: "row", paddingHorizontal: 10 }}
          onPress={colapsHandler}
        >
          <View
            style={{
              width: 32,
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <Icon
              name={colaps ? "chevron-up" : "chevron-down"}
              size={16}
              color={Colors.dark.black}
            />
          </View>
          <TouchableOpacity onPress={() => editItem(item._id)}>
            <Icon name="pencil" size={22} color={Colors.dark.icon_input} />
          </TouchableOpacity>
          <Label lable={item.title} type="caption" />
        </TouchableOpacity>

        <TouchableOpacity onPress={addItemHandler}>
          <Icon name="plus" size={22} color={Colors.dark.icon_input} />
        </TouchableOpacity>
      </View>

      {colaps && (
        <Animated.View
          layout={Layout.springify()}
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          style={{
            backgroundColor: Colors.dark.item,
            paddingHorizontal: 10,
            overflow: "hidden"
          }}
        >
          <AcceptItem
            items={item.sugroup}
            isSuccess={isSuccess}
            onReset={onReset}
            idsection={item._id!}
            onModify={onModify}
          />
        </Animated.View>
      )}
    </View>
  );
};

export default ColapsItemAcceptForm;

const styles = StyleSheet.create({});
