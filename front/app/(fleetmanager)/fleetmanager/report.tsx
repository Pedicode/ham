import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import ReportMachine from "@/components/ReportMachine";
import { useGetMachibeReportListQuery } from "@/services/commonApi";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import PersianDatePicker from "../../../components/DataPicker";

type Props = {};

const Report = (props: Props) => {
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState("");
  const [visibleDate, setVisibleDate] = useState(false);
  const param: any = useRoute().params;
  const { data, isSuccess, isLoading } = useGetMachibeReportListQuery({
    idm: param.machinId
  });
  const options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  };

  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="ثبت کارکرد" type="subheader" />
          <Image
            source={require("@/assets/images/event_r.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      {isLoading ? <Loader /> : null}
      <View
        style={{
          flexDirection: "row-reverse",
          zIndex: 99999999999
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
        <TouchableOpacity onPress={() => setVisibleDate(() => !visibleDate)}>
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
      <FlashList
        data={
          selectedDate
            ? data?.filter((item) => item.date == selectedDate)
            : data?.filter(
                (item) =>
                  new Date(item.timeEnd).getDate() !== new Date().getDate()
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
          return <ReportMachine item={item} />;
        }}
      />
    </View>
  );
};

export default Report;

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
