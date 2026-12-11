import Chatreader from "@/app/chatreader";
import Avatar from "@/components/Avatar";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { IFildeContact } from "@/interface/chat.i";
import { useGetContactsQuery } from "@/services/chatApi";
import { getRole } from "@/ui/role";
import { getShadowStyle } from "@/ui/shadow";
import { FlashList } from "@shopify/flash-list";
import React, { useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import EmptyList from "./EmptyList";
import SearchPanel from "./Search";

type Props = {};

export interface IDetails {
  id: string;
  name: string;
  logo: string;
  idreciverUser: string;
}
const WebChat = (props: Props) => {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const isWebMobile = isWeb && width < 700;
  const chat_content = isWebMobile
    ? width
    : isWeb
    ? Size.mobile.chat_content
    : width;
  const [searchQuery, setSearchQuery] = useState("");
  const { data, refetch, isLoading, isSuccess } = useGetContactsQuery();
  const [idSelect, setIdSelect] = useState<string>("");

  const [dataSearch, setDataSearch] = useState<IFildeContact[]>([]);
  const [idPress, setIdPress] = useState<IDetails>({
    id: "",
    name: "",
    logo: "",
    idreciverUser: ""
  });
  const chatHandler = (id: string, logo: string, name: string, uid: string) => {
    setIdSelect(() => id);
    setIdPress((prev) => ({
      ...prev,
      id: id,
      logo: logo,
      name: name,
      idreciverUser: uid
    }));
  };

  const serach = (text: string) => {
    if (text && data) {
      setDataSearch(() =>
        data.filter(
          (item) =>
            (item.name && item?.name.includes(text)) ||
            (item?.workshop && item?.workshop.includes(text))
        )
      );
    } else setDataSearch(() => []);
  };

  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="چت" type="caption" />
          <Image
            source={require("@/assets/images/chat_empty.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View
        style={{
          flex: 1,
          flexDirection: "row"
        }}
      >
        <View
          style={{
            backgroundColor: Colors.dark.back_strong_gray,

            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            ...getShadowStyle()
          }}
        >
          {isLoading ? <Loader /> : null}
          <View
            style={{
              width: chat_content,
              height: "100%"
            }}
          >
            <SearchPanel
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={serach}
            />
            <FlashList
              data={dataSearch.length ? dataSearch : data}
              extraData={idSelect}
              keyExtractor={(item) => item._id.toString()}
              showsVerticalScrollIndicator={false}
              estimatedItemSize={50}
              ListEmptyComponent={() => (
                <EmptyList
                  title={`شماهنوز لیست مخاطب ندارید`}
                  style={{ width: "100%", height: "100%" }}
                />
              )}
              renderItem={({ item, index }) => {
                const isSelected = idSelect.toString() === item._id.toString();
                return (
                  <TouchableOpacity
                    style={[
                      {
                        width: "100%",
                        backgroundColor: isSelected
                          ? Colors.dark.background
                          : "transparent",
                        paddingVertical: 5,
                        paddingHorizontal: 10,

                        borderColor: isSelected ? "blue" : "transparent"
                      },
                      { marginVertical: 5 }
                    ]}
                    onPress={() =>
                      chatHandler(
                        item._id,
                        item.imageprofile ? item.imageprofile : item.logo || "",
                        item.workshop ? item.workshop : item.name,
                        item.uid
                      )
                    }
                  >
                    <Avatar
                      index={index}
                      cordinate={60}
                      numberOfLines={1}
                      item={{
                        imageprofile: item?.logo
                          ? item.logo
                          : item?.imageprofile
                          ? item.imageprofile
                          : "",
                        name: item?.workshop ? item.name : ""
                      }}
                      titile={item?.workshop ? item.workshop : item.name}
                      type="row"
                      style={{
                        justifyContent: "center",
                        alignItems: "center"
                      }}
                      styleText={{
                        flexBasis: "80%",
                        alignItems: "center"
                      }}
                      styleContainer={{
                        width: "100%",
                        alignItems: "center"
                      }}
                      styleLabels={{
                        flexBasis: "80%"
                      }}
                    >
                      <Label
                        lable={getRole(item.role || "")}
                        type="subheader"
                        stl={{ flexBasis: "20%" }}
                      />
                    </Avatar>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
        {idPress.id ? (
          <View style={{ flex: 1, borderRadius: 30, paddingHorizontal: 5 }}>
            <Chatreader details={idPress} />
          </View>
        ) : !idPress.id ? (
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              flex: 1
            }}
          >
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                width: "50%"
              }}
            >
              <Image
                source={require("@/assets/images/chat_empty.png")}
                style={{ opacity: 0.6, width: 124, height: 124 }}
              />
              <Label
                lable={
                  "با سیستم چت یکپارچه، تعمیرکاران، رانندگان و مدیران واحدها همیشه در کنار هم‌اند — برای نگهداری بهتر، پاسخگویی سریع‌تر و عملکرد روان‌تر ناوگان."
                }
                type="subheader"
                stl={{ textAlign: "center" }}
              />
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default WebChat;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10
  },
  image: {
    width: 32,
    height: 32
  },
  row: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  }
});
