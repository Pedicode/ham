import React from "react";
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  View
} from "react-native";

type Props = {
  image: any;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  modalVisible: boolean;
};

const ImageWithModal = ({ image, setModalVisible, modalVisible }: Props) => {
  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="fade"
      onRequestClose={() => setModalVisible(false)}
    >
      <Pressable style={styles.overlay} onPress={() => setModalVisible(false)}>
        <View style={styles.imageContainer}>
          <Image source={image} resizeMode="contain" style={styles.image} />
        </View>
      </Pressable>
    </Modal>
  );
};

export default ImageWithModal;

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center"
  },
  imageContainer: {
    width: width * 0.95,
    height: height * 0.85,
    borderRadius: 12,
    overflow: "hidden"
  },
  image: {
    width: "100%",
    height: "100%"
  }
});
