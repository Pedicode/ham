import { IAcceptForm, ResultOfAccept } from "@/interface/repair_item.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import Input from "./Input";
import ItemCheck from "./ItemCheck";
import Label from "./Label";

type Props = {
  title: string;
  disable: boolean;
  setDataItems: React.Dispatch<React.SetStateAction<IAcceptForm>>;
  id: string;
  iditem: string;
  rowData: ResultOfAccept | undefined;
};
const selectItem = [
  { id: "OK", title: "OK" },
  { id: "CH", title: "CH" },
  { id: "RE", title: "RE" }
];
const AddInput = ({
  setValue,
  disable
}: {
  setValue: React.Dispatch<React.SetStateAction<string | undefined>>;
  disable: boolean;
}) => {
  const [text, setText] = useState("");
  const onSubmit = () => {
    setValue(() => text);
    router.back();
  };
  return (
    <View style={{ width: "100%", top: -30, gap: 10, paddingHorizontal: 20 }}>
      <Input
        value={text}
        valueState={setText}
        placeHolder={"توضیحات"}
        iconName={"notebook-plus-outline"}
        autoFocus={true}
        multiline={true}
        numberOfLines={4}
        textAlign="right"
      />
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          width: "100%"
        }}
      >
        <Button
          title={"درج متن"}
          onPress={onSubmit}
          style={{
            width: "100%",
            borderRadius: 13
          }}
          disable={disable}
        />
      </View>
    </View>
  );
};
const SelcectItem = ({
  title,
  disable,
  setDataItems,
  id,
  iditem,
  rowData
}: Props) => {
  const [value, setValue] = useState(rowData ? rowData.description : "");
  const [currentSelect, setCurrentSelect] = useState<number>(-1);
  const updateResultById = (
    id: string,
    updatedData: Partial<ResultOfAccept>
  ) => {
    setDataItems((prevState) => ({
      ...prevState,
      result: prevState.result.map((item) =>
        item.id === id ? { ...item, ...updatedData } : item
      )
    }));
  };
  const dispatch = useDispatch();
  const des = () => {
    dispatch(
      setSelectBox({
        content: <AddInput disable={disable} setValue={setValue} />,
        descript: "",
        title: "توضیحات"
      })
    );
    router.push("/selectbox");
  };
  useEffect(() => {
    if (currentSelect > -1) {
      updateResultById(iditem, {
        description: value,
        status: selectItem[currentSelect].title.toLowerCase(),
        type: title
      });
    }
  }, [currentSelect]);
  useEffect(() => {
    if (value) {
      updateResultById(iditem, {
        description: value
      });
    }
  }, [value]);
  return (
    <View style={{ opacity: disable ? 0.4 : 1 }}>
      <View style={styles.row}>
        <View
          style={[
            styles.row,
            {
              width: "40%",
              alignItems: "flex-start",
              justifyContent: "flex-start",
              left: -10
            }
          ]}
        >
          {selectItem.map((item, index) => {
            const isIndex = rowData
              ? selectItem.findIndex(
                  (i) => i.id === rowData?.status.toUpperCase()
                )
              : currentSelect;
            return (
              <ItemCheck
                key={item.id}
                disable={disable}
                items={item}
                index={index}
                currentSelect={isIndex}
                setCurrentSelect={setCurrentSelect}
              />
            );
          })}
          <Label
            lable={title}
            type="caption"
            stl={{ fontSize: 12, position: "absolute", top: -20, left: 5 }}
          />
        </View>
        <TouchableOpacity
          onPress={des}
          style={{
            width: "60%",
            alignItems: "flex-start",
            backgroundColor: "#fff",
            paddingHorizontal: 10,
            paddingVertical: 10,
            borderRadius: 13
          }}
          disabled={disable}
        >
          <Label
            lable={value ? value : "درج توضیحات"}
            type="caption"
            numberOfLines={2}
            stl={{ fontSize: 12 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SelcectItem;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    marginVertical: 1,
    paddingHorizontal: 5,
    paddingVertical: 5
  }
});
