import Colors from "@/constants/Colors";
import { getLTRStyle, getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import AddImageDesc from "./AddImageDesc";
import Label from "./Label";

type Props = {
  setImageform: React.Dispatch<React.SetStateAction<any[]>>;
  imageform?: any[];
  label?: string;
  showComment?: boolean;
};

const Addmedia = ({
  setImageform,
  imageform,
  label,
  showComment = true
}: Props) => {
  const [modalVisible, setModalVisible] = useState(false);

  const imagePickerHandler = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      quality: 1,
      allowsMultipleSelection: true,
      cameraType: ImagePicker.CameraType.back,
      selectionLimit: 5,
      presentationStyle: ImagePicker.UIImagePickerPresentationStyle.PAGE_SHEET
    });

    if (!result.canceled) {
      const newMedia: any[] = result.assets.map((asset) => ({
        name: asset.fileName,
        type: asset.mimeType,
        uri:
          Platform.OS === "ios" ? asset.uri.replace("file://", "") : asset.uri
      }));
      setImageform((prev) => [...(prev || []), ...newMedia]);
      setImages((prev) => [...(prev || []), ...newMedia]);
    }
  };
  const captureFromCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: "images",
      allowsEditing: false,
      quality: 1,
      allowsMultipleSelection: true,
      cameraType: ImagePicker.CameraType.back,
      selectionLimit: 10,
      presentationStyle: ImagePicker.UIImagePickerPresentationStyle.FULL_SCREEN
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      const newMedia: any = {
        name: asset.fileName,
        type: asset.mimeType,
        uri:
          Platform.OS === "ios" ? asset.uri.replace("file://", "") : asset.uri
      };
      setImageform((prev) => [...(prev || []), newMedia]);
      setImages((prev) => [...(prev || []), newMedia]);
    }
  };
  const [images, setImages] = useState<any[]>([]);

  useEffect(() => {
    images && setImageform(() => images);
  }, [images]);
  useEffect(() => {
    setImages(() => (imageform ? imageform : []));
  }, []);
  return (
    <View style={styles.container}>
      <Label
        lable={
          label ? label : "جهت بارگزاری تصاویر از گزینه های زیر استفاده کنید"
        }
        type="subheader"
      />
      <View style={styles.row}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={imagePickerHandler}
          style={styles.btn}
        >
          <Icon name="camera-burst" size={32} color={Colors.dark.icon_input} />
          <Label
            lable="از گالری"
            type="subheader"
            stl={{ color: Colors.dark.icon_input }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={captureFromCamera}
          style={styles.btn}
        >
          <Icon name="camera" size={32} color={Colors.dark.icon_input} />
          <Label
            lable="از دوربین"
            type="subheader"
            stl={{ color: Colors.dark.icon_input }}
          />
        </TouchableOpacity>
      </View>
      <ScrollView
        style={{ ...getLTRStyle(), maxHeight: 300 }}
        showsVerticalScrollIndicator={false}
        horizontal={showComment ? false : true}
        contentContainerStyle={{
          gap: 10
        }}
      >
        {images?.length ? (
          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            style={styles.openButton}
          >
            <Text style={{ color: "#fff", fontFamily: "Shabnam" }}>
              نمایش تصاویر و توضیحات هر تصویر
            </Text>
          </TouchableOpacity>
        ) : null}
        <ModalViewImage
          images={images}
          modalVisible={modalVisible}
          setImages={setImages}
          setModalVisible={setModalVisible}
          showComment={showComment}
        />
      </ScrollView>
    </View>
  );
};

export default Addmedia;
const ModalViewImage = ({
  setModalVisible,
  modalVisible,
  images,
  setImages,
  showComment
}: {
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  modalVisible: boolean;
  images: any[];
  setImages: React.Dispatch<React.SetStateAction<any[]>>;
  showComment: boolean;
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalContent}>
          <ScrollView
            contentContainerStyle={{ gap: 10 }}
            showsVerticalScrollIndicator={false}
          >
            {images?.length
              ? images.map((item, index) => (
                  <AddImageDesc
                    item={item}
                    key={`image_modal_${index}`}
                    setImageform={setImages}
                    showComment={showComment}
                  />
                ))
              : null}
          </ScrollView>

          {/* دکمه بستن */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(false)}
          >
            <Text style={{ color: "#fff", fontFamily: "Shabnam" }}>بستن</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    gap: 10,
    ...getRTLStyle()
  },
  btn: {
    width: 80,
    height: 80,
    borderWidth: 0.5,
    borderColor: "#FFC700",
    borderStyle: "dotted",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    backgroundColor: Colors.dark.background,
    ...getShadowStyle()
  },
  row: {
    flexDirection: "row",
    gap: 10
  },
  openButton: {
    backgroundColor: "#0B9883",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20
  },
  modalContent: {
    backgroundColor: Colors.dark.background,
    borderRadius: 15,
    padding: 15,
    maxHeight: "80%"
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: "#e53935",
    padding: 10,
    borderRadius: 8,
    alignItems: "center"
  }
});
