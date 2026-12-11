import { Size } from "@/constants/Size";
import { ITabContact } from "@/interface/chat.i";
import { getRTLStyle } from "@/ui/rtl";
import React, { useEffect, useState } from "react";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import TabItem from "./TabItem";

interface Props {
  filterData: ITabContact[];
  setCurrentTabFlag: React.Dispatch<React.SetStateAction<string>>;
}

const ChatContact = ({ filterData, setCurrentTabFlag }: Props) => {
  const [currentTab, setCurrentTab] = useState(0);

  const handlePress = (index: number) => {
    setCurrentTab(index);
    setCurrentTabFlag(filterData[index].flag);
  };
  useEffect(() => {
    setCurrentTabFlag(filterData[currentTab].flag);
  }, []);
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const isWebMobile = isWeb && width < 700;
  const [chat_content, setChat_content] = useState(0);
  const [handleSize, setHandleSize] = useState(0);
  useEffect(() => {
    setChat_content(() =>
      isWebMobile ? width : isWeb ? Size.mobile.chat_content : width
    );
  }, [width]);
  useEffect(() => {
    setHandleSize(() => chat_content / filterData.length);
  }, [chat_content]);

  return (
    <View style={styles.container}>
      {filterData.map((item, index) => {
        const isFocus = index === currentTab;
        return (
          <TouchableOpacity
            key={`tab_${index}`}
            onPress={() => handlePress(index)}
            style={{
              width: handleSize,
              justifyContent: "center",
              alignItems: "center",
              borderBottomWidth: isFocus ? 2 : 0,
              borderBottomColor: isFocus ? "#0180FF" : "transparent"
            }}
          >
            <TabItem {...item} index={index} newrequest={0} isFocus={isFocus} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default ChatContact;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    justifyContent: "space-around",
    position: "relative",
    paddingBottom: 10,
    ...getRTLStyle()
  },
  handle: {
    position: "absolute",
    bottom: 0,
    height: 3,
    backgroundColor: "#0180FF",
    borderRadius: 2
  }
});
