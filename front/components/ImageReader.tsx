import Colors from "@/constants/Colors";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Input from "./Input";
import Label from "./Label";

type Props = {
  idImage: string;
  description?: string;
  imageUrl: string;
  actionHandler?: (
    action: "edit" | "delete",
    idImage: string,
    description: string
  ) => void;
  type: "readonly" | "edit";
};

const ImageReader = ({
  imageUrl,
  idImage,
  description,
  type,
  actionHandler
}: Props) => {
  const [addDes, setAddDes] = useState(description);
  return (
    <ScrollView style={[styles.container]} showsVerticalScrollIndicator={false}>
      {type === "edit" ? (
        <View
          style={{
            width: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            padding: 10,
            position: "absolute",
            zIndex: 9999999,
            top: 1,
            paddingHorizontal: 20,
            gap: 10
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 10,

              paddingHorizontal: 10
            }}
          >
            <TouchableOpacity
              onPress={() =>
                actionHandler &&
                actionHandler("delete", idImage, addDes ? addDes : "")
              }
            >
              <Icon name="delete-empty" size={32} color={"#FF7174"} />
              <Label lable={"حذف"} type="button" stl={{ color: "#fff" }} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                actionHandler &&
                actionHandler("edit", idImage, addDes ? addDes : "")
              }
            >
              <Icon name="content-save-edit" size={32} color={"#fff"} />
              <Label lable={"ذخیره"} type="button" stl={{ color: "#fff" }} />
            </TouchableOpacity>
          </View>
          <Input
            value={addDes}
            valueState={setAddDes}
            placeHolder={"توضیحات"}
            iconName={"comment-processing-outline"}
            autoFocus={false}
            selectTextOnFocus={false}
            multiline={true}
            numberOfLines={4}
            autoCapitalize="none"
            textAlign="right"
            style={{ borderRadius: 0, borderWidth: 0 }}
          />
        </View>
      ) : null}

      <Image
        source={{ uri: imageUrl }}
        style={[styles.image, { aspectRatio: Platform.OS === "web" ? 1 : 1 }]} // حفظ نسبت ابعاد
        resizeMode="contain"
      />
    </ScrollView>
  );
};

export default ImageReader;

const styles = StyleSheet.create({
  container: {
    width: "100%"
  },
  image: {
    width: "100%", // تنظیم عرض تصویر به 100 درصد صفحه
    height: undefined,
    top: -50
  },

  icon: {
    fontSize: 30,
    color: Colors.dark.icon_input
  }
});
