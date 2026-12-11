import EmptyList from "@/components/EmptyList";
import GroupBox from "@/components/GroupBox";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import ReportMachine from "@/components/ReportMachine";
import { useGetAllReportMachineQuery } from "@/services/fleetApi";
import { FlashList } from "@shopify/flash-list";
import React, { useState } from "react";
import PersianDatePicker from "../../../components/DataPicker";

import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

type Props = {};

const Listreport = (props: Props) => {
  const { data, isSuccess, isLoading } = useGetAllReportMachineQuery();
  const [selectedDate, setSelectedDate] = useState("");
  const [visibleDate, setVisibleDate] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="مدیریت کارکرد" type="subheader" />
          <Image
            source={require("@/assets/images/event_r.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {isLoading ? <Loader /> : null}
        <GroupBox lable="کارکرد امروز" style={{ flex: 1 }}>
          <FlashList
            data={data?.filter(
              (item) =>
                new Date(item.timeEnd).getDate() === new Date().getDate(),
            )}
            keyExtractor={(item) => item._id.toString()}
            contentContainerStyle={{ paddingBottom: 20 }}
            horizontal
            ListEmptyComponent={() => (
              <EmptyList
                title={`مقداری  ثبت نشده است`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            showsVerticalScrollIndicator={false}
            estimatedItemSize={50}
            renderItem={({ item, index }) => {
              return <ReportMachine item={item} />;
            }}
          />
        </GroupBox>
        <GroupBox lable="سایر روزها" style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row-reverse",
              zIndex: 99999999999,
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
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
              lable="فیلتر "
              type="subheader"
              stl={{
                textAlign: "center",
                marginBottom: 10,
                color: "#177AD5",
              }}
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
                ? data?.filter((item) => item.date == selectedDate)
                : data?.filter(
                    (item) =>
                      new Date(item.timeEnd).getDate() !== new Date().getDate(),
                  )
            }
            keyExtractor={(item) => item._id.toString()}
            contentContainerStyle={{ paddingBottom: 20 }}
            ListEmptyComponent={() => (
              <EmptyList
                title={`مقداری  ثبت نشده است`}
                style={{ width: "100%", height: "100%" }}
              />
            )}
            showsVerticalScrollIndicator={false}
            estimatedItemSize={50}
            renderItem={({ item, index }) => {
              return <ReportMachine item={item} />;
            }}
          />
        </GroupBox>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Listreport;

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
