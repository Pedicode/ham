import { IFildeContact } from "@/interface/chat.i";
import { useGetContactsQuery } from "@/services/chatApi";
import { getRole } from "@/ui/role";
import { getRTLStyle } from "@/ui/rtl";
import { FlashList } from "@shopify/flash-list";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import Avatar from "./Avatar";
import EmptyList from "./EmptyList";
import Label from "./Label";
import Loader from "./Loader";
import SearchPanel from "./Search";

type Props = {};

const UsersAdmin = (props: Props) => {
  const { data, refetch, isLoading, isSuccess } = useGetContactsQuery();
  const [dataSearch, setDataSearch] = useState<IFildeContact[]>([]);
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
  return (
    <View style={styles.container}>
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
            title={`کاربری  ندارید`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        estimatedItemSize={50}
        renderItem={({ item, index }) => {
          return (
            <View
              style={[
                {
                  width: "100%",
                  paddingVertical: 5,
                  paddingHorizontal: 10
                },
                { marginVertical: 5 }
              ]}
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
                  alignItems: "center",
                  flexDirection: "row-reverse"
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
            </View>
          );
        }}
      />
    </View>
  );
};

export default UsersAdmin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    ...getRTLStyle()
  }
});
