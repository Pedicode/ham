import Avatar from "@/components/Avatar";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import { IFildeContact } from "@/interface/chat.i";
import { useGetContactsQuery } from "@/services/chatApi";
import { getRole } from "@/ui/role";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import EmptyList from "./EmptyList";
import SearchPanel from "./Search";

type Props = {};

export interface IDetails {
  id: string;
  name: string;
  logo: string;
  idreciverUser: string;
}
const Mobilechat = (props: Props) => {
  const [dataSearch, setDataSearch] = useState<IFildeContact[]>([]);
  const { data, refetch, isLoading, isSuccess } = useGetContactsQuery();
  const [searchQuery, setSearchQuery] = useState("");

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
  const chatHandler = (id: string, logo: string, name: string, uid: string) => {
    router.push({
      pathname: "/chatreader",
      params: { id: id, image: logo, name, idreciverUser: uid }
    });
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
          flex: 1
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "transparent",
            padding: 10
          }}
        >
          <SearchPanel
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSearch={serach}
          />
          {isLoading ? <Loader /> : null}
          <FlashList
            data={dataSearch.length ? dataSearch : data}
            keyExtractor={(item) => item._id.toString()}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
              <EmptyList
                title={`شماهنوز لیست مخاطب ندارید`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            estimatedItemSize={50}
            renderItem={({ item, index }) => {
              return (
                <TouchableOpacity
                  style={[{ marginVertical: 5 }]}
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
    </View>
  );
};

export default Mobilechat;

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
