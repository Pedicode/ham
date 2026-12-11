import Colors from "@/constants/Colors";
import { IMachinList } from "@/interface/machine";
import { getRTLStyle } from "@/ui/rtl";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";

type Props = {
  item: IMachinList;
  selcetMachineHnadler: (item: any) => void;
  deleteItem: (id: string) => void;
  width: number;
};

const ItemMachineSys = ({
  item,
  selcetMachineHnadler,
  deleteItem,
  width
}: Props) => {
  const { _id, typeMachein, type, description, model, image } = item;

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        {
          width
        }
      ]}
      onLongPress={() => deleteItem(_id)}
      onPress={() => selcetMachineHnadler(item)}
    >
      <View style={styles.text}>
        <View style={styles.row}>
          <Label lable="مدل خودرو" type="subheader" />
          <Label
            lable={model}
            type="subheader"
            stl={{
              color: Colors.dark.ham
            }}
          />
        </View>
        <View style={styles.row}>
          <Label lable="نوع دستگاه" type="subheader" />
          <Label
            lable={type}
            type="subheader"
            stl={{
              color: Colors.dark.ham
            }}
          />
        </View>
        <View style={styles.row}>
          <Label lable="نوع خودرو" type="subheader" />
          <Label
            lable={typeMachein}
            type="subheader"
            stl={{
              color: Colors.dark.ham
            }}
          />
        </View>
        <View style={styles.row}>
          <Label lable="توضیحات فنی" type="subheader" />
          <Label
            lable={description}
            numberOfLines={2}
            type="subheader"
            stl={{
              color: Colors.dark.ham,
              textAlign: "right"
            }}
          />
        </View>
      </View>
      <View style={styles.circle}>
        <Image
          source={{ uri: image }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );
};

export default ItemMachineSys;

const styles = StyleSheet.create({
  btn: {
    paddingHorizontal: 20,
    flexDirection: "column-reverse",
    alignItems: "flex-end",
    gap: 5,
    borderRightColor: Colors.dark.ham,
    borderRightWidth: 8,
    margin: 1
  },
  image: {
    width: "100%",
    height: "100%"
  },
  circle: {
    width: 150,
    height: 90,
    marginBottom: 10
  },
  text: {
    alignItems: "flex-end",
    width: "100%",
    top: -20
  },
  row: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    ...getRTLStyle()
  }
});
