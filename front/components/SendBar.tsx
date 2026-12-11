import Colors from "@/constants/Colors";
import { ChatTypeFile } from "@/interface/chat.i";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { ActivityIndicator } from "react-native-paper";
interface IProps {
  onSend: (message: string, type: ChatTypeFile) => void;
  camerahandler: () => void;
  imageform?: any[];
  isLoading: boolean;
}
const SendBar = ({ onSend, camerahandler, imageform, isLoading }: IProps) => {
  const [message, setMessage] = useState("");
  const [inputHeight, setInputHeight] = useState(50); // initial height
  const pressTextHandler = () => {
    if (imageform && imageform.length > 0) {
      onSend(message, ChatTypeFile.IMAGE);
      setMessage(""); // Clear the input after sending

      return;
    } else {
      if (message.trim() === "") return; // Prevent sending empty messages
      onSend(message, ChatTypeFile.TEXT);
      setMessage(""); // Clear the input after sending
    }
  };
  const pressImageHandler = () => {
    camerahandler();
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "height" : "padding"}
      keyboardVerticalOffset={10}
      style={[styles.container]}
    >
      <View
        style={[styles.sender_container, { height: Math.max(50, inputHeight) }]}
      >
        <TextInput
          value={message}
          placeholder="متن ..."
          keyboardAppearance="light"
          placeholderTextColor={Colors.dark.sub_title}
          multiline
          onChangeText={setMessage}
          onContentSizeChange={(e) => {
            setInputHeight(e.nativeEvent.contentSize.height + 10);
          }}
          style={[
            styles.input,
            { height: inputHeight },
            Platform.OS === "web" && { outlineWidth: 0 }
          ]}
        />
        {imageform ? (
          <TouchableOpacity
            style={{ position: "absolute", left: 10, top: 12 }}
            onPress={pressImageHandler}
          >
            <Icon name="camera" size={32} color={Colors.dark.sub_title} />
          </TouchableOpacity>
        ) : null}
      </View>
      {isLoading ? (
        <ActivityIndicator size={"small"} />
      ) : (
        <TouchableOpacity onPress={pressTextHandler}>
          <Icon name="send-circle" size={50} color={Colors.dark.bordr_or} />
        </TouchableOpacity>
      )}
    </KeyboardAvoidingView>
  );
};

export default SendBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    bottom: 10,
    paddingHorizontal: 30
  },
  input: {
    fontFamily: "Shabnam",
    paddingLeft: 50,
    paddingRight: 20,
    fontSize: 16,
    color: Colors.dark.title,
    borderRadius: 30,
    height: "100%",
    width: "100%",
    textAlignVertical: "top",
    ...getRTLStyle()
  },
  sender_container: {
    width: "100%",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.dark.input_back,
    paddingVertical: 12
  }
});
