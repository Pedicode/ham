import AddAcceptForm from "@/components/AddAcceptForm";
import AddMachineType from "@/components/AddMachineType";
import ColapsItemAcceptForm from "@/components/ColapsItemAcceptForm";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Line from "@/components/Line";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import {
  useGetAllMachineTypeQuery,
  useGetAllVisitFormQuery,
  useModifyAllVisitTypeMutation
} from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const VisitForm = (props: Props) => {
  const dispath = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: GetAllMAchineType, isLoading: isLoadingMachine } =
    useGetAllMachineTypeQuery();
  const {
    data: GetVisitItem,
    isLoading,
    isFetching
  } = useGetAllVisitFormQuery();
  const [selectMachine, setSelectMachine] = useState<any>(
    GetAllMAchineType ? GetAllMAchineType[0] : null
  );
  const [filteredData, setFilteredData] = useState(GetVisitItem);
  const addMachinType = () => {
    dispath(
      setSelectBox({
        content: <AddMachineType />,
        descript: "",
        title: "ماشین جدید"
      })
    );
    router.push("/selectbox");
  };
  const addItems = () => {
    dispath(
      setSelectBox({
        content: <AddAcceptForm type="visitform" />,
        descript: "",
        title: "آیتم جدید"
      })
    );
    router.push("/selectbox");
  };
  const [modifyAllVisitType, { isSuccess, reset }] =
    useModifyAllVisitTypeMutation({
      fixedCacheKey: "modify_visit"
    });

  useEffect(() => {
    if (selectMachine && GetVisitItem) {
      const result = GetVisitItem.filter((item) => {
        return item.sugroup?.some((group) =>
          group.typeMachine.includes(selectMachine.name)
        );
      });
      setFilteredData(result);
    } else {
      setFilteredData(GetVisitItem); // یا [] اگر نخوای چیزی نشون بدی
    }
  }, [selectMachine, GetVisitItem, isFetching]);
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
    }
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View
          style={{
            flexDirection: "row-reverse",
            paddingHorizontal: 20,
            gap: 10
          }}
        >
          <Image
            source={require("@/assets/images/per.png")}
            style={{ width: 40, height: 40 }}
          />
          <Label lable="فرم بازدید دوره ای" type="caption" />
        </View>
      </HeaderBack>
      <View
        style={{
          width: Size.mobile.width
        }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.row}>
            <TouchableOpacity style={styles.btn} onPress={addMachinType}>
              <Icon
                name="truck-medical"
                size={22}
                color={Colors.dark.icon_input}
              />
              <Label
                lable={"ماشین جدید"}
                type="caption"
                stl={{ fontSize: 14 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={addItems} style={styles.btn}>
              <Icon
                name="square-plus"
                size={22}
                color={Colors.dark.icon_input}
              />
              <Label
                lable={"آیتم جدید"}
                type="caption"
                stl={{ fontSize: 14 }}
              />
            </TouchableOpacity>
          </View>

          <Line />
          {isLoadingMachine && <Loader />}
          {isLoading && <Loader />}
          <View style={{}}>
            {GetAllMAchineType && GetAllMAchineType.length > 0 && (
              <FlatList
                data={GetAllMAchineType}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item._id!.toString()}
                renderItem={({ item, index }) => {
                  const isSelect = selectMachine?._id === item._id;

                  return (
                    <TouchableOpacity
                      key={item._id!.toString()}
                      style={{ alignItems: "center", marginHorizontal: 5 }}
                      onPress={() => setSelectMachine(item)}
                    >
                      <Icon
                        name="truck-monster"
                        size={32}
                        color={Colors.dark.header}
                      />
                      <Label
                        lable={item.name}
                        type="subheader"
                        stl={{
                          color: Colors.dark.header,
                          fontSize: 14,
                          top: -5
                        }}
                      />
                      {isSelect && (
                        <View style={{ position: "absolute" }}>
                          <Icon
                            name="check"
                            size={32}
                            color={Colors.dark.back_blue}
                          />
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </View>
        </View>
      </View>
      {selectMachine && GetVisitItem && GetVisitItem?.length > 0 && (
        <FlatList
          data={GetVisitItem}
          keyExtractor={(item) => item._id!.toString()}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <EmptyList
              title={`${selectMachine?.name} ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          renderItem={({ item, index }) => {
            return (
              <ColapsItemAcceptForm
                item={item}
                onReset={reset}
                isSuccess={isSuccess}
                selectMachine={selectMachine}
                onModify={modifyAllVisitType}
              />
            );
          }}
        />
      )}
    </View>
  );
};

export default VisitForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center"
  },
  search: {
    marginVertical: 5,
    ...getRTLStyle()
  },
  btn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5
  },
  row: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    ...getRTLStyle()
  }
});
