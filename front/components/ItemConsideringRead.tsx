import Colors from "@/constants/Colors";
import { Activiation } from "@/interface/repair_item.interface";
import { IConsidering } from "@/interface/request.interface";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { statusReader } from "@/ui/statusReader";
import { convertToPersianDateTime } from "@/util/date";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import Label from "./Label";

type Props = {
  item: IConsidering;
  index: number;
  idlistr: string;
  idr: string;
  type: "technecian" | "repairmanager";
};
const ITEM_ICON_SIZE = 23;
const ItemConsideringRead = ({ index, item, idlistr, idr, type }: Props) => {
  // const dispatch = useDispatch();
  // const [deleteCheckupReader, { isSuccess, reset }] =
  //   useDeleteCheckupReaderMutation({
  //     fixedCacheKey: "upd-key"
  //   });

  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexDirection: "row"
        }}
      >
        <Label
          lable={convertToPersianDateTime(item.createdAt.toString())}
          type="subheader"
          stl={{ fontSize: 14 }}
        />
      </View>
      <View style={styles.group_row}>
        <Icon name="wrench" size={ITEM_ICON_SIZE} color={"#000"} />
        <Label lable={item.title} type="caption" stl={{ color: "#000" }} />
      </View>
      <View style={styles.group_row}>
        <Icon name="tractor-variant" size={ITEM_ICON_SIZE} color={"#000"} />
        <Label
          lable={`توضیحات کارشناس : ${item.description}`}
          type="subheader"
          stl={{ color: "#000" }}
        />
      </View>

      <View style={styles.group_row}>
        <Icon
          name="cash-check"
          size={ITEM_ICON_SIZE}
          color={Colors.dark.back_blue}
        />
        <Label
          lable={`قیمت نهایی : ${formatCurrencyIRR(item.finalfee || "0")}`}
          type="caption"
          stl={{ color: Colors.dark.back_blue, fontSize: 14 }}
        />
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <Label
          lable={`وضعیت پذیرش کارفرما : ${statusReader(item.status)}`}
          type="caption"
          stl={{
            color:
              item.status === Activiation.UNKNOWN
                ? Colors.dark.back_blue
                : item.status === Activiation.ACTIVE
                ? Colors.dark.active
                : Colors.dark.error
          }}
        />
      </View>
      <ScrollView horizontal>
        {item.media &&
          item.media.map((item, index) => {
            return (
              <Image
                source={{ uri: item.path }}
                key={item._id}
                style={styles.image}
                resizeMode="cover"
              />
            );
          })}
      </ScrollView>
    </View>
  );
};

export default ItemConsideringRead;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 10,
    ...getRTLStyle()
  },
  group_row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 1
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 18,
    marginVertical: 5,
    marginHorizontal: 2,
    borderColor: Colors.dark.button_border,
    borderWidth: 5
  }
});
