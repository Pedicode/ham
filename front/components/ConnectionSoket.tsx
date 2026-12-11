import { Connection } from "@/interface/admin.t";
import { useGetConnectionQuery } from "@/services/adminApi";
import { FlashList } from "@shopify/flash-list";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import EmptyList from "./EmptyList";
import ItemConnectionWs from "./ItemConnectionWs";
import Loader from "./Loader";
import SearchPanel from "./Search";
type Props = {};

const ConnectionSoket = (props: Props) => {
  const { data, isLoading } = useGetConnectionQuery(undefined, {
    pollingInterval: 1000, // 1 second
    refetchOnFocus: true
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [dataFilter, setDataFilter] = useState<Connection[]>([]);
  const onSearch = (text: string) => {
    if (text && data) {
      setDataFilter(() =>
        data.filter(
          (item) =>
            item.uid.username.includes(text) ||
            item.ip.includes(text) ||
            item.userAgent.includes(text) ||
            item.uid.role.includes(text)
        )
      );
    } else setDataFilter([]);
  };

  return (
    <View style={{ flex: 1 }}>
      <SearchPanel
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={onSearch}
      />
      {isLoading ? <Loader /> : null}
      <FlashList
        data={dataFilter.length ? dataFilter : data}
        keyExtractor={(item) => item._id.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <EmptyList
            title={`ارتباطی ندارید`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        estimatedItemSize={50}
        renderItem={({ item, index }) => {
          return <ItemConnectionWs item={item} />;
        }}
      />
    </View>
  );
};

export default ConnectionSoket;

const styles = StyleSheet.create({});
