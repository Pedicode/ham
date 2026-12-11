import Colors from "@/constants/Colors";
import { IRepairment } from "@/interface/request.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useMediaActionsMutation } from "@/services/commonApi";
import { useDeleteCheckupReaderMutation } from "@/services/repairmangApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import AddRepairment from "./AddRepairment";
import Delete from "./Delete";
import ImageReader from "./ImageReader";
import Label from "./Label";

type Props = {
  itemReapir: IRepairment;
  index: number;
  idlistr: string;
  idr: string;
  type: "admin" | "client" | "org";
  disable?: boolean;
};
const ITEM_ICON_SIZE = 23;
const RepairingItemList = ({
  index,
  itemReapir,
  idlistr,
  idr,
  type,
  disable = false
}: Props) => {
  const dispatch = useDispatch();
  const [deleteCheckupReader, { isSuccess, reset }] =
    useDeleteCheckupReaderMutation({
      fixedCacheKey: "upd-key"
    });
  const editHandler = () => {
    dispatch(
      setSelectBox({
        content: (
          <AddRepairment
            type={type}
            idr={idr}
            idrequestItem={idlistr}
            item={itemReapir}
          />
        ),
        descript: itemReapir.title,
        title: "ویرایش"
      })
    );
    router.push("/selectbox");
  };
  const deleteConsider = () => {
    const data = {
      idr,
      idrequestItem: idlistr,
      idConsider: itemReapir._id
    };
    deleteCheckupReader(data);
    reset();
    router.back();
  };
  const [mediaActions, { reset: mediaReset, isLoading, isError, error }] =
    useMediaActionsMutation({
      fixedCacheKey: "mediaAction"
    });
  const deleteHandler = () => {
    dispatch(
      setSelectBox({
        content: <Delete deleteHandler={deleteConsider} />,
        descript: "",
        title: "حذف"
      })
    );
    router.push("/selectbox");
  };
  const actionImageBtn = (
    action: "edit" | "delete",
    idImage: string,
    description: string
  ) => {
    let itemToserver: any = {
      idImage,
      idITable: itemReapir._id,
      idRequestList: idlistr,
      idr: idr,
      nametabel: "repairment",
      action: action,
      description: description
    };

    mediaActions(itemToserver);
    router.dismissAll(), mediaReset();
  };

  const imageReaderHandler = (item: any) => {
    dispatch(
      setSelectBox({
        content: (
          <ImageReader
            idImage={item._id}
            actionHandler={actionImageBtn}
            imageUrl={item.path}
            type={disable ? "readonly" : "edit"}
            description={item.description}
          />
        ),
        descript: "",
        title: item.description
      })
    );
    router.push("/selectbox");
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexDirection: "row"
        }}
      >
        {itemReapir.createdAt ? (
          <Label
            lable={convertToPersianDateTime(itemReapir.createdAt.toString())}
            type="subheader"
            stl={{ fontSize: 14 }}
          />
        ) : null}
        {disable ? null : (
          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity onPress={editHandler}>
              <Icon name="lead-pencil" size={32} color={"#00FF15"} />
            </TouchableOpacity>
            <TouchableOpacity onPress={deleteHandler}>
              <Icon name="delete-empty" size={32} color={"#FF7174"} />
            </TouchableOpacity>
          </View>
        )}
      </View>
      <View style={styles.group_row}>
        <Icon
          name="wrench"
          size={ITEM_ICON_SIZE}
          color={Colors.dark.icon_input}
        />
        <Label lable={itemReapir.title} type="caption" />
      </View>
      <View style={styles.group_row}>
        <Icon
          name="tractor-variant"
          size={ITEM_ICON_SIZE}
          color={Colors.dark.icon_input}
        />
        <Label
          lable={`توضیحات کارشناس : ${itemReapir.description}`}
          type="subheader"
        />
      </View>
      {["org", "admin"].includes(type) ? (
        <View style={styles.group_row}>
          <Icon
            name="cash"
            size={ITEM_ICON_SIZE}
            color={Colors.dark.icon_input}
          />
          <Label
            lable={`هزینه کار  : ${formatCurrencyIRR(
              itemReapir.finalfee || "0"
            )}`}
            type="subheader"
            stl={{ fontSize: 14 }}
          />
        </View>
      ) : null}

      {!["org"].includes(type) ? (
        <View style={styles.group_row}>
          <Icon
            name="cash-check"
            size={ITEM_ICON_SIZE}
            color={Colors.dark.icon_input}
          />
          <Label
            lable={`قیمت تکنسین : ${formatCurrencyIRR(
              itemReapir.feeRepairman || "0"
            )}`}
            type="caption"
            stl={{ fontSize: 14 }}
          />
        </View>
      ) : null}
      <View style={styles.group_row}>
        <Icon
          name="alarm-multiple"
          size={ITEM_ICON_SIZE}
          color={Colors.dark.icon_input}
        />
        <Label
          lable={`تاریخ شروع : ${itemReapir.startAt}`}
          type="subheader"
          stl={{ fontSize: 14 }}
        />
      </View>
      <View style={styles.group_row}>
        <Icon name="alert-circle-check-outline" size={ITEM_ICON_SIZE} />
        <Label
          lable={`تاریخ پایان : ${itemReapir.endAt}`}
          type="subheader"
          stl={{ fontSize: 14 }}
        />
      </View>
      <ScrollView horizontal>
        {itemReapir.media &&
          itemReapir.media.map((image, index) => {
            return (
              <TouchableOpacity
                key={`${image._id}_img`}
                onPress={() => imageReaderHandler(image)}
              >
                <Image
                  source={{ uri: image.path }}
                  style={styles.image}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            );
          })}
      </ScrollView>
    </View>
  );
};

export default RepairingItemList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 10,
    ...getRTLStyle()
  },
  group_row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 1,
    width: "90%"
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
