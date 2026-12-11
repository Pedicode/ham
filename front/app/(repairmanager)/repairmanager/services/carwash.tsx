import CornerButton from "@/components/CornerButton";
import DetailsRecordCarwashCar from "@/components/DetailsRecordCarwashCar";
import EmptyList from "@/components/EmptyList";
import GroupBox from "@/components/GroupBox";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Pelack from "@/components/Pelack";
import ShowRecordCarwashItem from "@/components/ShowRecordCarwashItem";
import Colors from "@/constants/Colors";
import { IAllResponseCarwashTech } from "@/interface/technecian";
import { setFormt } from "@/redux/slices/Form.slice";
import { useGetAllCarwashRepairQuery } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { FlashList } from "@shopify/flash-list";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {
  forign?: boolean;
};

const Carwash = ({ forign = false }: Props) => {
  const { data: finishedData, refetch: refetchFinished } =
    useGetAllCarwashRepairQuery({ type: "finish" });
  const { data: doingData, refetch: refetchedoing } =
    // 定义一个pelack状态，用于存储车牌号
    useGetAllCarwashRepairQuery({ type: "doing" });
  // 定义一个search状态，用于存储搜索结果
  const [pelack, setPelack] = useState<Array<string>>([]);
  // 当pelack状态或finishedData状态发生变化时，执行该函数
  const [search, setSearch] = useState<IAllResponseCarwashTech[]>([]);
  useEffect(() => {
    if (pelack.join("").length === 8 && finishedData) {
      // 如果pelack状态长度为8且finishedData存在，则将finishedData中车牌号与pelack相同的记录存储到search状态中
      setSearch(() =>
        finishedData.filter(
          (item) =>
            Array.isArray(item.pelack) &&
            item.pelack.join("") === pelack.join("")
        )
      );
    } else {
      setSearch([]);
      // 否则将search状态置为空数组
    }
  }, [pelack, finishedData]);
  useFocusEffect(
    // 当组件加载时，重新获取已完成和正在进行的洗车记录
    useCallback(() => {
      refetchFinished?.();
      refetchedoing?.();
    }, [refetchFinished, refetchedoing])
  );
  const dispatch = useDispatch();
  // 获取dispatch函数
  const pressDetails = (item: IAllResponseCarwashTech) => {
    // 点击详情按钮时，跳转到详情页面
    dispatch(
      setFormt({
        content: <DetailsRecordCarwashCar data={item} />,
        descript: "",
        title: "کارواش"
      })
    );
    router.push("/form");
  };
  const showdetails = (pelack: string) => {
    if (forign)
      router.push({
        pathname: "/employment/carwashdetailsreader",
        params: { pelack }
      });
    else
      router.push({
        pathname: "/repairmanager/carwashdetailsreader",
        params: { pelack }
      });
  };
  return (
    // 返回组件内容
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="کارواش" type="subheader" />
          <Image
            source={require("@/assets/images/car-wash.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View
        style={{ ...getRTLStyle(), marginBottom: 10, paddingHorizontal: 10 }}
      >
        <GroupBox lable="در حال انجام">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {doingData && doingData.length > 0 ? (
              doingData?.map((item, index) => {
                return (
                  <CornerButton
                    key={item._id}
                    image={require("@/assets/images/car-wash.png")}
                    title={`${item.pelack[3]} ${item.pelack[2]}${item.pelack[1]} ${item.pelack[0]}`}
                    onPress={() => pressDetails(item)}
                  />
                );
              })
            ) : (
              <Label lable={"موردی یافت نشد"} type="subheader" />
            )}
          </ScrollView>
        </GroupBox>
      </View>

      <View style={{ top: -16, paddingHorizontal: 20 }}>
        <Pelack setPelack={setPelack} label="جستجو" type="subheader" />
      </View>

      <FlashList
        data={search.length > 0 ? search : finishedData}
        keyExtractor={(item) => item._id.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <EmptyList
            title={`کارواشی ثبت نشده است`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        estimatedItemSize={50}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity
              onPress={() => showdetails(item.pelack.join(""))}
              key={item._id}
              style={{
                marginVertical: 5,
                paddingHorizontal: 20,
                backgroundColor: Colors.dark.input_back,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <ShowRecordCarwashItem
                pelack={item.pelack}
                count={item.operationDoing.length.toString()}
                item={item.operationDoing}
              />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Carwash;

const styles = StyleSheet.create({
  container: {
    flex: 1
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
