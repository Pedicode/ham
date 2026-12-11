import { IMedia } from "@/interface/request.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import GroupBox from "./GroupBox";
import ImageReader from "./ImageReader";

type Props = {
  width: number;
  height: number;
  images: IMedia[];
  title: string;
  labelLeftTyp?:
    | "header"
    | "subheader"
    | "body"
    | "caption"
    | "button"
    | "error";
  labelleft?: string;
  TextStyle?: StyleProp<TextStyle>;
};

const ImageGellary = ({
  width,
  height,
  title,
  images,
  TextStyle,
  labelleft,
  labelLeftTyp
}: Props) => {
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
    <View style={styles.container}>
      <GroupBox
        lable={title}
        TextStyle={TextStyle}
        labelleft={labelleft}
        labelLeftTyp={labelLeftTyp}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {images.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => imageReaderHandler(item)}
                key={index}
                style={{ width: width, height: height }}
              >
                <Image
                  source={{ uri: item.path }}
                  style={{ width: width, height: height, borderRadius: 6 }}
                />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </GroupBox>
    </View>
  );
};

export default ImageGellary;

const styles = StyleSheet.create({
  container: {
    width: "100%"
  }
});
