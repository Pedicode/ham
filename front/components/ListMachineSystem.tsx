import { Size } from "@/constants/Size";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { setSelectUserMachine } from "@/redux/slices/select_machine_user";
import { useGetAllMachineQuery } from "@/services/machinesListApi";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import EmptyList from "./EmptyList";
import ItemMachineSys from "./ItemMachineSys";
import Loader from "./Loader";
import SearchPanel from "./Search";

type Props = {};

const ListMachineSystem = (props: Props) => {
  const { data, isLoading, isSuccess } = useGetAllMachineQuery();
  const dispatch = useDispatch();

  const selcetMachineHnadler = (item: any) => {
    dispatch(
      setSelectUserMachine({
        name: `${item.type}/${item.typeMachein} ${item.description} مدل ${item.model}`,
        id: item._id,
        image: item.image
      })
    );
    dispatch(
      setSelectBox({
        content: "",
        descript: "",
        title: ""
      })
    );
    router.back();
  };
  const [searchQuery, setSearchQuery] = useState("");
  const [dataFilter, setDataFilter] = useState(data);
  const onSearch = (text: string) => {
    if (text.length > 0) {
      setDataFilter(() =>
        data?.filter((item) => {
          const combined = `${item.type}-${item.description}-${item.model}-${item.typeMachein}`;
          return combined.includes(text);
        })
      );
    } else {
      setDataFilter(data);
    }
  };
  return (
    <View style={styles.container}>
      <SearchPanel
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={onSearch}
      />
      {isLoading ? <Loader /> : null}
      <FlashList
        data={dataFilter ? dataFilter : data}
        keyExtractor={(item) => item._id.toString()}
        showsHorizontalScrollIndicator={false}
        estimatedItemSize={50}
        ListEmptyComponent={() => (
          <EmptyList
            title={`موردی  یافت نشده است`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        renderItem={({ item, index }) => {
          return (
            <ItemMachineSys
              key={item._id}
              item={item}
              deleteItem={() => {}}
              width={Size.mobile.width - 40}
              selcetMachineHnadler={selcetMachineHnadler}
            />
          );
        }}
      />
    </View>
  );
};

export default ListMachineSystem;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "space-between"
  }
});
