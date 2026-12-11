import EmptyList from "@/components/EmptyList";
import GroupBox from "@/components/GroupBox";
import HeaderBack from "@/components/HeaderBack";
import ItemGas from "@/components/ItemGas";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import { useGetGasMachineUnicQuery } from "@/services/fleetApi";
import { convertToPersianDateTime } from "@/util/date";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import { BarChart } from "react-native-gifted-charts";
import PersianDatePicker from "../../../components/DataPicker";

type Props = {};

const Gas = (props: Props) => {
  const param: any = useRoute().params;
  const { data, isSuccess, isLoading } = useGetGasMachineUnicQuery({
    machinId: param.machinId
  });
  const [today, setToday] = useState<number>(0);
  const [other, setOther] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [visibleDate, setVisibleDate] = useState(false);
  useEffect(() => {
    if (isSuccess && data) {
      const todayData = data.result.filter(
        (item) => new Date(item.createdAt).getDate() === new Date().getDate()
      );
      const countListr = todayData.reduce((acc, item) => {
        return acc + item.gasamount;
      }, 0);
      const otherData = data.result.filter(
        (item) => new Date(item.createdAt).getDate() !== new Date().getDate()
      );
      const countListrorther = otherData.reduce((acc, item) => {
        return acc + item.gasamount;
      }, 0);
      setToday(() => countListr);
      setOther(() => countListrorther);
    }
  }, [isSuccess, data]);
  const { width } = useWindowDimensions();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="مدیریت سوخت" type="subheader" />
          <Image
            source={require("@/assets/images/gas.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      {isLoading ? <Loader /> : null}
      <View style={{ width: "100%" }}>
        <BarChart
          barWidth={80}
          width={width}
          noOfSections={3}
          frontColor="#177AD5"
          barBorderRadius={4}
          data={data?.report}
          showValuesAsTopLabel
          scrollAnimation
          scrollEventThrottle={16}
          xAxisColor="#333"
          yAxisTextStyle={{
            fontFamily: "Shabnam",
            fontSize: 12,
            color: "#333"
          }}
          yAxisThickness={0}
          xAxisThickness={0}
          side="right"
          xAxisLabelTextStyle={{
            fontFamily: "Shabnam",
            fontSize: 12,
            color: "#333"
          }}
        />
      </View>
      <GroupBox lable=" سوخت گیری روزانه">
        <Label lable={`مجموع سوخت امروز: ${today} لیتر`} type="caption" />
        <FlashList
          data={
            data &&
            data.result.filter(
              (item) =>
                new Date(item.createdAt).getDate() === new Date().getDate()
            )
          }
          horizontal
          keyExtractor={(item) => item._id.toString()}
          ListEmptyComponent={() => (
            <EmptyList
              title={`مقداری  ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          renderItem={({ item, index }) => {
            const date = convertToPersianDateTime(item.createdAt).split(" ");
            return <ItemGas item={item} />;
          }}
        />
      </GroupBox>
      <GroupBox lable="سایر سوختگیری ها">
        <View
          style={{
            flexDirection: "row-reverse",
            zIndex: 99999999999,
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%"
          }}
        >
          <View
            style={{
              flexDirection: "row-reverse",
              zIndex: 99999999999,
              width: "80%"
            }}
          >
            <PersianDatePicker
              hideInput={true}
              visibleStd={visibleDate}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
            <Label
              lable="فیلتر بر اساس "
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
                <Label
                  lable={"حذف فیلتر"}
                  stl={{ color: "red" }}
                  type="subheader"
                />
              </TouchableOpacity>
            ) : null}
          </View>
          <Label
            lable={`مجموع کل سوختگیری: ${other} لیتر`}
            type="subheader"
            stl={{ alignItems: "flex-start" }}
          />
        </View>
        <FlashList
          data={
            selectedDate
              ? data?.result.filter((item) => item.date == selectedDate)
              : data?.result.filter(
                  (item) =>
                    new Date(item.createdAt).getDate() !== new Date().getDate()
                )
          }
          keyExtractor={(item) => item._id.toString()}
          ListEmptyComponent={() => (
            <EmptyList
              title={`مقداری  ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          renderItem={({ item, index }) => {
            const date = convertToPersianDateTime(item.createdAt).split(" ");
            return <ItemGas item={item} />;
          }}
        />
      </GroupBox>
    </ScrollView>
  );
};

export default Gas;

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
