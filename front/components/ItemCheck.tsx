import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import Label from "./Label";

type Props = {
  items: any;
  index: number;
  setCurrentSelect: React.Dispatch<React.SetStateAction<number>>;
  currentSelect: number;
  disable: boolean;
};

const ItemCheck = ({
  items,
  index,
  setCurrentSelect,
  currentSelect,
  disable
}: Props) => {
  const [isFocused, setIsFocused] = useState(false);
  useEffect(() => {
    setIsFocused(() => currentSelect === index);
  }, [currentSelect]);

  const pressHandler = () => {
    setCurrentSelect(() => index);
  };
  return (
    <TouchableOpacity
      disabled={disable}
      style={[
        styles.item,
        { backgroundColor: isFocused ? "#71ECFF" : "#D9D9D9" }
      ]}
      onPress={pressHandler}
    >
      <Label lable={items.title} type="caption" stl={{ color: "#000" }} />
    </TouchableOpacity>
  );
};

export default ItemCheck;

const styles = StyleSheet.create({
  item: {
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8
  }
});
