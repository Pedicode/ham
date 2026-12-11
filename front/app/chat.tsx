import Mobilechat from "@/components/MobileChat";
import WebChat from "@/components/WebChat";
import React from "react";
import { Platform, useWindowDimensions } from "react-native";

type Props = {};

const chat = (props: Props) => {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";

  const isWebMobile = isWeb && width < 700;
  let content: any;
  if (isWeb && !isWebMobile) {
    content = <WebChat />;
  } else if (isWebMobile || !isWeb) {
    content = <Mobilechat />;
  }
  return <>{content}</>;
};

export default chat;
