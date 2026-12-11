import EmptyList from "@/components/EmptyList";
import GroupBox from "@/components/GroupBox";
import HeaderBack from "@/components/HeaderBack";
import ItemGas from "@/components/ItemGas";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import { useGetAllGasMachineListQuery } from "@/services/fleetApi";
import { FlashList } from "@shopify/flash-list";
import React, { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { BarChart } from "react-native-gifted-charts";
import PersianDatePicker from "../../../components/DataPicker";
type Props = {};

const ListGas = (props: Props) => {
  const { data, isSuccess, isLoading, isFetching, refetch } =
    useGetAllGasMachineListQuery();
  const [today, setToday] = useState<number>(0);
  const [other, setOther] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [visibleDate, setVisibleDate] = useState(false);
  useEffect(() => {
    if (isSuccess && data.result.length) {
      const todayData = data.result.filter(
        (item) => new Date(item.createdAt).getDate() === new Date().getDate(),
      );
      const countListr = todayData.reduce((acc, item) => {
        return acc + item.gasamount;
      }, 0);
      const otherData = data.result.filter(
        (item) => new Date(item.createdAt).getDate() !== new Date().getDate(),
      );
      setToday(() => countListr);
      setOther(otherData);
    }
  }, [isSuccess, data]);
  useEffect(() => {
    refetch();
  }, []);
  const { width } = useWindowDimensions();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="مدیریت سوخت" type="subheader" />
          <Image
            source={require("@/assets/images/gas.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {isLoading ? <Loader /> : null}
        <View style={{ width: "100%" }}>
          <BarChart
            barWidth={80}
            width={width}
            noOfSections={3}
            frontColor="#177AD5"
            barBorderRadius={4}
            data={data?.report}
            scrollAnimation
            scrollEventThrottle={16}
            showValuesAsTopLabel
            xAxisColor="#333"
            yAxisTextStyle={{
              fontFamily: "Shabnam",
              fontSize: 12,
              color: "#333",
            }}
            yAxisThickness={0}
            xAxisThickness={0}
            side="right"
            xAxisLabelTextStyle={{
              fontFamily: "Shabnam",
              fontSize: 12,
              color: "#333",
            }}
          />
        </View>
        <GroupBox lable="تاریخ ثبت سوخت روزانه">
          <Label lable={`مجموع سوخت امروز: ${today} لیتر`} type="caption" />
          <FlashList
            data={
              data &&
              data.result.filter(
                (item) =>
                  new Date(item.createdAt).getDate() === new Date().getDate(),
              )
            }
            horizontal
            keyExtractor={(item) => item._id.toString()}
            ListEmptyComponent={() => (
              <EmptyList
                title={`سوخت ثبت نشده است`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            showsVerticalScrollIndicator={false}
            estimatedItemSize={50}
            renderItem={({ item, index }) => {
              return <ItemGas item={item} />;
            }}
          />
        </GroupBox>
        <GroupBox lable="سایر روزها">
          <View
            style={{
              flexDirection: "row-reverse",
              zIndex: 99999999999,
              gap: 10,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View style={{ width: "50%" }}>
              <PersianDatePicker
                hideInput={true}
                visibleStd={visibleDate}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            </View>
            <Label
              lable="فیلتر"
              type="subheader"
              stl={{ textAlign: "center", marginBottom: 10, color: "#177AD5" }}
            />
            <TouchableOpacity
              onPress={() => setVisibleDate(() => !visibleDate)}
            >
              <Label
                lable={selectedDate ? selectedDate : "همه روزها"}
                type="caption"
              />
            </TouchableOpacity>
            {selectedDate ? (
              <TouchableOpacity onPress={() => setSelectedDate(() => "")}>
                <Label lable={"حذف"} stl={{ color: "red" }} type="subheader" />
              </TouchableOpacity>
            ) : null}
          </View>
          <FlashList
            data={
              selectedDate
                ? data?.result.filter((item) => item.date == selectedDate)
                : data?.result.filter(
                    (item) =>
                      new Date(item.createdAt).getDate() !==
                      new Date().getDate(),
                  )
            }
            keyExtractor={(item) => item._id.toString()}
            ListEmptyComponent={() => (
              <EmptyList
                title={`سوخت ثبت نشده است`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            showsVerticalScrollIndicator={false}
            estimatedItemSize={50}
            renderItem={({ item, index }) => {
              return <ItemGas item={item} />;
            }}
          />
        </GroupBox>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ListGas;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  image: {
    width: 32,
    height: 32,
  },
  row: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
});
