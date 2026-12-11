import { getShadowStyle } from "@/ui/shadow";
import React, { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View
} from "react-native";
import { ActivityIndicator } from "react-native-paper";
import Label from "./Label";

type Props = {
  text?: string;
  image?: ImageSourcePropType;
  time: string;

  isMe: boolean;
};

const NoteBubble: React.FC<Props> = ({ text, image, time, isMe }) => {
  const [contentHeight, setContentHeight] = useState(0);

  return (
    <View style={[styles.messageRow, styles.rightAlign]}>
      <View
        style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}
        onLayout={(event) => {
          const { height } = event.nativeEvent.layout;
          setContentHeight(height);
        }}
      >
        <View style={{ padding: 10 }}>
          {image ? (
            <View>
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
            </View>
          ) : null}
          {text ? (
            <Label
              stl={{
                marginBottom: 6,
                color: "#000",
                lineHeight: 30,
                fontSize: 16
              }}
              lable={text}
              type="subheader"
            />
          ) : null}
          <View style={styles.footer}>
            <Text style={styles.time}>{time}</Text>
          </View>
        </View>

        <Image
          source={require("@/assets/images/down_edg.png")}
          style={[
            styles.down_edg,
            { height: contentHeight * 0.3, top: contentHeight * 0.18 }
          ]}
          resizeMode="stretch"
        />
      </View>
    </View>
  );
};

export default NoteBubble;

const styles = StyleSheet.create({
  messageRow: {
    flexDirection: "row",
    paddingHorizontal: 10,
    marginVertical: 20
  },
  leftAlign: {
    justifyContent: "flex-start"
  },
  rightAlign: {
    justifyContent: "flex-end"
  },
  bubble: {
    maxWidth: "90%",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    ...getShadowStyle(),
    position: "relative"
  },
  bubbleMe: {
    backgroundColor: "#dcf8c6", // WhatsApp green
    borderTopRightRadius: 0,
    ...getShadowStyle()
  },
  bubbleOther: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 0
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    color: "#333",
    marginBottom: 6
  },
  time: {
    fontSize: 12,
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
  },
  down_edg: {
    width: "100%"
  }
});
