import AddCircle from "@/components/AddCircle";
import AddRepairItemAdmin from "@/components/AddRepairItemAdmin";
import Confirm from "@/components/Confirm";
import HeaderBack from "@/components/HeaderBack";
import ItemRepairAdmin from "@/components/ItemRepairAdmin";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import SearchPanel from "@/components/Search";
import { Size } from "@/constants/Size";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useAddRepairItemsAdminMutation } from "@/services/adminApi";
import { useGetReapirItemQuery } from "@/services/repairItemApi";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const RepairType = (props: Props) => {
  const { data, isLoading, refetch } = useGetReapirItemQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [dataFilter, setDataFilter] = useState(data);
  const [add, setAdd] = useState(false);
  const dispatch = useDispatch();
  const onPresssHandler = () => {
    dispatch(
      setFormt({
        content: <AddRepairItemAdmin setAdd={setAdd} />,
        title: "افزودن عنوان تعمیر",
        descript: ""
      })
    );
    router.push("/form");
  };
  const [addRepairItemsAdmin] = useAddRepairItemsAdminMutation({
    fixedCacheKey: "addRepairItemsAdmin"
  });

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
  const confirm = (id: string) => {
    const data = {
      _id: id,
      action: "delete"
    };

    addRepairItemsAdmin(data);
    refetch();
    router.dismiss();
  };
  useEffect(() => {
    if (searchQuery && data) {
      setDataFilter(() => {
        const dataFilter = data.filter((item) => {
          // @ts-ignore
          return item.title.includes(searchQuery);
        });
        return dataFilter;
      });
    } else setDataFilter(() => []);
  }, [searchQuery]);
  useEffect(() => {
    if (add) refetch();
  }, [add]);
  const onSearch = (text: string) => {};
  const editPreshHandler = (item: any) => {
    dispatch(
      setFormt({
        content: <AddRepairItemAdmin setAdd={setAdd} item={item} />,
        title: "ویرایش عنوان تعمیر",
        descript: ""
      })
    );
    router.push("/form");
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="عناوین تعمیر" type="subheader" />
          <Image
            source={require("@/assets/images/req_repair.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View style={{ width: Size.mobile.width, flex: 1 }}>
        <SearchPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={onSearch}
        />
        {isLoading ? <Loader /> : null}
        <FlatList
          data={dataFilter && dataFilter.length > 0 ? dataFilter : data}
          keyExtractor={(item) => item._id.toString()}
          contentContainerStyle={{
            paddingBottom: 1
          }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            return (
              <ItemRepairAdmin
                item={item}
                onpress={editPreshHandler}
                dleteHandler={confirmHandler}
              />
            );
          }}
        />
      </View>

      <AddCircle presssHandler={onPresssHandler} />
    </View>
  );
};

export default RepairType;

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
