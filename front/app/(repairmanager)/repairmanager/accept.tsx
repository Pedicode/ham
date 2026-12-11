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
import { setNotification } from "@/redux/slices/notification.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import {
  useGetAllAcceptFormQuery,
  useGetAllMachineTypeQuery,
  useModifyAcceprFrmTypeMutation
} from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";

import Icon from "@expo/vector-icons/FontAwesome6";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Accept = (props: Props) => {
  const dispath = useDispatch();

  const {
    data: GetAllMAchineType,
    isLoading: isLoadingMachine,
    error,
    refetch
  } = useGetAllMachineTypeQuery();
  const [selectMachine, setSelectMachine] = useState<any>(
    GetAllMAchineType ? GetAllMAchineType[0] : null
  );
  const {
    data: GetAcceptItem,
    isLoading,
    isFetching
  } = useGetAllAcceptFormQuery(undefined, { pollingInterval: 3000 });
  const [filteredData, setFilteredData] = useState(GetAcceptItem);
  const addMachinType = () => {
    dispath(
      setSelectBox({
        content: <AddMachineType />,
        descript: "",
        title: "نوع دستگاه"
      })
    );
    router.push("/selectbox");
  };
  const [
    modifyAcceprFrmType,
    { isLoading: isLoadings, isError, isSuccess, reset }
  ] = useModifyAcceprFrmTypeMutation({
    fixedCacheKey: "modify_form"
  });
  const addItems = () => {
    if (GetAllMAchineType && GetAllMAchineType.length > 0) {
      dispath(
        setSelectBox({
          content: <AddAcceptForm type="acccepfrom" />,
          descript: "",
          title: "آیتم جدید"
        })
      );
      router.push("/selectbox");
    } else {
      dispath(
        setNotification({
          color: Colors.dark.success,
          buttonTitle: "",
          description: "ابتدا نوع دستگاه را ثبت کنید",
          title: `نوع دستگاه`,
          isOpen: true,
          icon: "circle-question"
        })
      );
    }
  };
  useEffect(() => {
    if (selectMachine && GetAcceptItem) {
      const result = GetAcceptItem.filter((item) => {
        return item.sugroup?.some((group) =>
          group.typeMachine.includes(selectMachine.name)
        );
      });

      setFilteredData(result);
    } else {
      setFilteredData(GetAcceptItem);
    }
  }, [selectMachine, GetAcceptItem, isFetching]);

  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
    }
  }, [isSuccess]);
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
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
            source={require("@/assets/images/accept.png")}
            style={{ width: 40, height: 40 }}
          />
          <Label lable="فرم پذیرش" type="caption" />
        </View>
      </HeaderBack>

      <View
        style={{
          width: Size.mobile.width
        }}
      >
        <View style={{ flex: 1, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: "row", gap: 10, ...getRTLStyle() }}>
            <TouchableOpacity style={styles.btn} onPress={addMachinType}>
              <Icon
                name="truck-medical"
                size={22}
                color={Colors.dark.icon_input}
              />
              <Label
                lable={"نوع دستگاه"}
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
          {isLoading || isLoadingMachine ? <Loader /> : null}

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
                    stl={{ color: Colors.dark.header, fontSize: 14, top: -5 }}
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
        </View>
      </View>
      <FlatList
        data={filteredData}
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
              onModify={modifyAcceprFrmType}
            />
          );
        }}
      />
    </View>
  );
};

export default Accept;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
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
    paddingHorizontal: 20,
    flexDirection: "row",
    gap: 10
  }
});
