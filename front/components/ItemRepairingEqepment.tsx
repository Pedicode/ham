import Colors from "@/constants/Colors";
import { IEquepmentList } from "@/interface/request.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useMediaActionsMutation } from "@/services/commonApi";
import { useDeleteCheckupReaderMutation } from "@/services/repairmangApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { statusReader } from "@/ui/statusReader";
import { convertToPersianDateTime } from "@/util/date";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import AddEquempment from "./AddEquempment";
import Delete from "./Delete";
import ImageReader from "./ImageReader";
import Label from "./Label";

type Props = {
  itemEquepment: IEquepmentList;
  index: number;
  idlistr: string;
  idr: string;
  type: "admin" | "client" | "org";
  disable?: boolean;
};
const ITEM_ICON_SIZE = 23;
const ItemRepairingEqepment = ({
  index,
  itemEquepment,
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
          <AddEquempment
            type={type}
            idr={idr}
            idrequestItem={idlistr}
            item={itemEquepment}
          />
        ),
        descript: itemEquepment.name,
        title: "ویرایش"
      })
    );
    router.push("/selectbox");
  };
  const deleteConsider = () => {
    const data = {
      idr,
      idrequestItem: idlistr,
      idConsider: itemEquepment._id
    };
    deleteCheckupReader(data);
  };
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.back();
    }
  }, [isSuccess]);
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
  const [mediaActions, { reset: mediaReset, isLoading, isError, error }] =
    useMediaActionsMutation({
      fixedCacheKey: "mediaAction-equemp"
    });
  const actionImageBtn = (
    action: "edit" | "delete",
    idImage: string,
    description: string
  ) => {
    let itemToserver: any = {
      idImage,
      idITable: itemEquepment._id,
      idRequestList: idlistr,
      idr: idr,
      nametabel: "equepmentList",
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
        <Label
          lable={convertToPersianDateTime(itemEquepment.createdAt!.toString())}
          type="subheader"
          stl={{ fontSize: 14 }}
        />
        {disable ? null : (
          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity onPress={editHandler} disabled={disable}>
              <Icon name="lead-pencil" size={32} color={"#077110ff"} />
            </TouchableOpacity>
            <TouchableOpacity onPress={deleteHandler} disabled={disable}>
              <Icon name="delete-empty" size={32} color={"#FF7174"} />
            </TouchableOpacity>
          </View>
        )}
      </View>
      <View style={styles.group_row}>
        <Icon name="wrench" size={ITEM_ICON_SIZE} />
        <Label lable={itemEquepment.name} type="caption" />
      </View>
      <View style={styles.group_row}>
        <Icon name="tractor-variant" size={ITEM_ICON_SIZE} />
        <Label
          lable={`توضیحات کارشناس : ${itemEquepment.description}`}
          type="subheader"
        />
      </View>
      {!["org"].includes(type) ? (
        <View style={styles.group_row}>
          <Icon name="cash" size={ITEM_ICON_SIZE} />
          <Label
            lable={`قیمت خرید : ${formatCurrencyIRR(
              itemEquepment.orginalfee || "0"
            )}`}
            type="subheader"
            stl={{ fontSize: 14 }}
          />
        </View>
      ) : null}
      {["org", "admin"].includes(type) ? (
        <View style={styles.group_row}>
          <Icon name="cash-check" size={ITEM_ICON_SIZE} />
          <Label
            lable={`قیمت اعلامی : ${formatCurrencyIRR(
              itemEquepment.finalfee || "0"
            )}`}
            type="caption"
            stl={{ fontSize: 14 }}
          />
        </View>
      ) : null}
      <View style={styles.group_row}>
        <Icon name="auto-fix" size={ITEM_ICON_SIZE} />
        {itemEquepment.type ? (
          <Label
            lable={`وضعیت کالا: ${statusReader(itemEquepment.type)}`}
            type="subheader"
            stl={{ fontSize: 14 }}
          />
        ) : null}
      </View>
      <ScrollView horizontal>
        {itemEquepment.media &&
          itemEquepment.media.map((image, index) => {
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

export default ItemRepairingEqepment;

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
