import Colors from "@/constants/Colors";
import { IConsidering } from "@/interface/request.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import {
  useDeleteCheckupReaderMutation,
  useDeleteChecupImageMutation
} from "@/services/repairmangApi";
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
import AddInitialCheckup from "./AddInitialCheckup";
import Delete from "./Delete";
import ImageReader from "./ImageReader";
import Label from "./Label";

type Props = {
  item: IConsidering;
  index: number;
  idlistr: string;
  idr: string;
  type: "technecian" | "repairmanager";
};
const ITEM_ICON_SIZE = 23;
const ItemConsidering = ({ index, item, idlistr, idr, type }: Props) => {
  const dispatch = useDispatch();
  const [deleteCheckupReader, { isSuccess, reset }] =
    useDeleteCheckupReaderMutation({
      fixedCacheKey: "upd-key"
    });
  const editHandler = () => {
    dispatch(
      setSelectBox({
        content: (
          <AddInitialCheckup
            idr={idr}
            isAdmin={type === "technecian" ? false : true}
            idrequestItem={idlistr}
            itemdata={item}
          />
        ),
        descript: item.title,
        title: "ویرایش"
      })
    );
    router.push("/selectbox");
  };
  const deleteConsider = () => {
    const data = {
      idr,
      idrequestItem: idlistr,
      idConsider: item._id
    };
    deleteCheckupReader(data);
    reset();
    router.back();
  };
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
  const [
    deleteChecupImage,
    { isSuccess: isSuccessDeleteImage, reset: resetDeleteImage, error }
  ] = useDeleteChecupImageMutation({
    fixedCacheKey: "delete_checup"
  });
  const actionHandler = (
    action: "edit" | "delete",
    idImage: string,
    description: string
  ) => {
    let dataitme: any = {
      idr,
      idrequestItem: idlistr,
      idConsider: item._id,
      idImage
    };
    switch (action) {
      case "delete":
        deleteChecupImage(dataitme);
        break;
      case "edit":
        dataitme.description = description;
        description && deleteChecupImage(dataitme);
        break;
      default:
        break;
    }
  };
  // useEffect(() => {
  //   if (isSuccessDeleteImage) {
  //     resetDeleteImage();
  //     router.dismiss();
  //   }
  // }, [isSuccessDeleteImage]);
  const imageShowhandler = (item: any) => {
    dispatch(
      setSelectBox({
        content: (
          <ImageReader
            idImage={item._id}
            imageUrl={item.path}
            type="edit"
            actionHandler={actionHandler}
          />
        ),
        descript: "",
        title: "تصاویر"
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
          lable={convertToPersianDateTime(item.createdAt.toString())}
          type="subheader"
          stl={{ fontSize: 14 }}
        />
        <View style={{ flexDirection: "row", gap: 10 }}>
          <TouchableOpacity onPress={editHandler}>
            <Icon name="lead-pencil" size={32} color={"#000"} />
          </TouchableOpacity>
          <TouchableOpacity onPress={deleteHandler}>
            <Icon name="delete-empty" size={32} color={"#800000"} />
          </TouchableOpacity>
        </View>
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
        <Icon name="cash" size={ITEM_ICON_SIZE} color={"#000"} />
        <Label
          lable={`قیمت تقریبی کارشناس : ${formatCurrencyIRR(
            item.feeRepairman || "0"
          )}`}
          type="subheader"
          stl={{ color: "#000", fontSize: 14 }}
        />
      </View>
      {type === "repairmanager" ? (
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
      ) : null}
      <ScrollView horizontal>
        {item.media &&
          item.media.map((item, index) => {
            return (
              <TouchableOpacity onPress={() => imageShowhandler(item)}>
                <Image
                  source={{ uri: item.path }}
                  key={item._id}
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

export default ItemConsidering;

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
