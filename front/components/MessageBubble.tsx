import { getShadowStyle } from "@/ui/shadow";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { ActivityIndicator } from "react-native-paper";
import ImageWithModal from "./ImageViewer";
import Label from "./Label";

type MessageStatus = "sent" | "delivered" | "seen";

type Props = {
  text?: string;
  image?: ImageSourcePropType;
  time: string;
  status: MessageStatus;
  isMe: boolean;
};

const ChatMessage: React.FC<Props> = ({ text, image, time, status, isMe }) => {
  const getStatusIcon = () => {
    switch (status) {
      case "sent":
        return <MaterialCommunityIcons name="check" size={16} color="#aaa" />;
      case "delivered":
        return (
          <MaterialCommunityIcons name="check-all" size={16} color="#aaa" />
        );
      case "seen":
        return (
          <MaterialCommunityIcons name="check-all" size={16} color="#4fc3f7" />
        );
    }
  };
  const [modalVisible, setModalVisible] = useState(false);
  const imageViewerHandler = () => {
    setModalVisible(() => true);
  };
  return (
    <View
      style={[styles.messageRow, isMe ? styles.rightAlign : styles.leftAlign]}
    >
      <ImageWithModal
        image={image}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
      <View
        style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}
      >
        {image ? (
          <TouchableOpacity onPress={imageViewerHandler}>
            <ActivityIndicator
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1
              }}
            />
            <Image source={image} style={styles.image} />
          </TouchableOpacity>
        ) : null}
        {text ? (
          <Label
            stl={{ marginBottom: 6, color: "#000" }}
            lable={text}
            type="subheader"
          />
        ) : null}
        <View style={styles.footer}>
          <Text style={styles.time}>{time}</Text>
          {isMe ? getStatusIcon() : null}
        </View>
      </View>
    </View>
  );
};

export default ChatMessage;

const styles = StyleSheet.create({
  messageRow: {
    flexDirection: "row",
    paddingHorizontal: 10,
    marginVertical: 6
  },
  leftAlign: {
    justifyContent: "flex-start"
  },
  rightAlign: {
    justifyContent: "flex-end"
  },
  bubble: {
    maxWidth: "80%",
    padding: 10,
    borderRadius: 16,
    ...getShadowStyle()
  },
  bubbleMe: {
    backgroundColor: "#dcf8c6", // WhatsApp green
    borderTopRightRadius: 0,
    ...getShadowStyle()
  },
  bubbleOther: {
    backgroundColor: "#e5e5ea",
    borderTopLeftRadius: 0,
    ...getShadowStyle()
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    color: "#333",
    marginBottom: 6
  },
  time: {
    fontSize: 14,
    color: "#777",
    marginRight: 4
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end"
  },
  image: {
    width: 220,
    height: 160,
    borderRadius: 12,
    marginBottom: 8,
    zIndex: 2
  }
});
