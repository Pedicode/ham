import { Media } from "@/ui/media.class";
import { Dimensions, Platform } from "react-native";

const { height, width } = Dimensions.get("window");
const media = new Media();

const isWeb = Platform.OS === "web";
const isWebMobile = isWeb && width < 600;
const fixedWidth = 432;

export const Size = {
  mobile: {
    width: isWebMobile ? width : isWeb ? fixedWidth : width,
    Panel: 400,
    form_width: isWebMobile ? width - 20 : isWeb ? fixedWidth : width - 20,
    width_footer: isWebMobile ? width : isWeb ? fixedWidth : width,
    height: height,
    chat_content: 300,
    left_padding: width * 0.09,
    font: {
      title: 20,
      subtitle: 13,
      caption: 16,
      button: 16,
      error: 12,
      subcaption: 13,
      back: 14,
      body: 14
    },
    auth: {
      size_sub_title: media.isMobile() ? 230 : 300,
      select_item: 300
    },
    input: {
      height: 50
    },
    icon: {
      back: media.isMobile() ? width * 0.07 : width * 0.03,
      header_main: 37
    },
    max_width: 400,
    machine: {
      webWidth: 391
    }
  }
};
