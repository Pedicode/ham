import AddCircle from "@/components/AddCircle";
import AddMachineAdmin from "@/components/AddMachineAdmin";
import Confirm from "@/components/Confirm";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import ItemMachineSys from "@/components/ItemMachineSys";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import SearchPanel from "@/components/Search";
import { Size } from "@/constants/Size";
import { IMachinList } from "@/interface/machine";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useGetAllMachineQuery } from "@/services/machinesListApi";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Machine = (props: Props) => {
  const dispatch = useDispatch();
  const { data, isLoading, isSuccess } = useGetAllMachineQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const { width } = useWindowDimensions();
  const ITEM_WIDTH = Size.mobile.width < 650 ? Size.mobile.width : 300;
  const clumn = width < 650 ? 1 : Math.floor(width / ITEM_WIDTH);
  const [dataFilter, setDataFilter] = useState(data);
  const confirmHandler = (id: string) => {
    dispatch(
      setSelectBox({
        title: "حذف آیتم",
        content: (
          <Confirm
            icon={require("@/assets/images/delete.png")}
            ConfirmHandler={() => confirm(id)}
            description="آیا مطمئن هستید که می‌خواهید این مورد را حذف کنید؟ این عمل قابل بازگشت نیست."
          />
        ),
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const confirm = (id: string) => {};
  const selcetMachineHnadler = (item: IMachinList) => {
    dispatch(
      setSelectBox({
        content: <AddMachineAdmin item={item} />,
        title: "ویرایش ماشین",
        descript: ""
      })
    );
    router.push("/selectbox");
  };

  const onPresssHandler = () => {
    dispatch(
      setSelectBox({
        content: <AddMachineAdmin />,
        title: "افزودن ماشین",
        descript: ""
      })
    );
    router.push("/selectbox");
  };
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
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="ماشین ها" type="subheader" />
          <Image
            source={require("@/assets/images/new_car.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      {isLoading ? <Loader /> : null}
      <View
        style={{
          width: "100%",
          height: "100%",
          flex: 1
        }}
      >
        <SearchPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={onSearch}
        />

        <FlashList
          data={dataFilter ? dataFilter : data}
          keyExtractor={(item) => item._id.toString()}
          estimatedItemSize={50}
          numColumns={clumn}
          ListEmptyComponent={() => (
            <EmptyList
              title={`موردی  ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          renderItem={({ item, index }) => {
            return (
              <ItemMachineSys
                width={ITEM_WIDTH}
                key={item._id}
                deleteItem={() => confirmHandler(item._id)}
                item={item}
                selcetMachineHnadler={() => selcetMachineHnadler(item)}
              />
            );
          }}
        />
      </View>

      <AddCircle presssHandler={onPresssHandler} />
    </View>
  );
};

export default Machine;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    alignItems: "center"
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
