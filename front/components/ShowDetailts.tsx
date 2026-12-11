import Colors from "@/constants/Colors";
import { Activiation } from "@/interface/repair_item.interface";
import { IConsidering } from "@/interface/request.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getShadowStyle } from "@/ui/shadow";
import { statusReader } from "@/ui/statusReader";
import { convertToPersianDateTime } from "@/util/date";
import { LinearGradient } from "expo-linear-gradient";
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
import ImageReader from "./ImageReader";
import Label from "./Label";

type Props = {
  item: IConsidering;
  owner: boolean;
};

const ShowDetailts = ({ item, owner }: Props) => {
  const dispatch = useDispatch();

  const imageReaderHandler = (item: any) => {
    dispatch(
      setSelectBox({
        content: (
          <ImageReader
            idImage={item._id}
            imageUrl={item.path}
            type={"readonly"}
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
    <LinearGradient
      colors={
        [Colors.dark.background, Colors.dark.back_strong_gray] // Background Linear Gradient
      }
      style={styles.container}
    >
      <View
        style={{
          alignItems: "flex-end",
          flexDirection: "row-reverse",
          justifyContent: "space-between"
        }}
      >
        <Label
          lable={convertToPersianDateTime(item.createdAt.toString())}
          type="subheader"
        />
      </View>
      <Label lable={item?.title} type="caption" />
      {item.description ? (
        <Label lable={item.description} type="subheader" />
      ) : null}
      {item.finalfee && owner ? (
        <View style={styles.row}>
          {item.description && (
            <Label
              lable={"هزینه اولیه"}
              type="caption"
              stl={{ fontSize: 13 }}
            />
          )}
          <Label
            lable={formatCurrencyIRR(item.finalfee)}
            type="caption"
            stl={{ color: "#B791FF" }}
          />
        </View>
      ) : null}

      <View style={styles.row}>
        <Label lable={"وضعیت"} type="caption" />
        <Label
          lable={statusReader(item.status)}
          type="caption"
          stl={{
            color:
              item.status === Activiation.UNKNOWN
                ? Colors.dark.back_blue
                : item.status === Activiation.ACTIVE
                ? Colors.dark.success
                : Colors.dark.error,

            fontSize: 13
          }}
        />
      </View>
      {item.media ? (
        <ScrollView horizontal>
          {item.media.map((image, index) => {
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
      ) : null}
    </LinearGradient>
  );
};

export default ShowDetailts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 10,
    ...getShadowStyle()
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between"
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
