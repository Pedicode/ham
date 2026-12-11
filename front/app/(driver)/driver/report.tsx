import AddCircle from "@/components/AddCircle";
import AddReportDriver from "@/components/AddReportDriver";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { setFormt } from "@/redux/slices/Form.slice";
import { useGetMachibeReportListQuery } from "@/services/commonApi";
import { calculateWorkDuration, getHourMinute } from "@/ui/dateUtil";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Report = (props: Props) => {
  const dispatch = useDispatch();
  const param: any = useRoute().params;
  const { data, isSuccess, isLoading } = useGetMachibeReportListQuery({
    idm: param.machinId
  });
  const options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  };

  const addGasHandler = () => {
    dispatch(
      setFormt({
        content: (
          <AddReportDriver mid={param.machinId} kilometer={param.kilometer} />
        ),
        descript: "",
        title: "فرم ثبت کارکرد"
      })
    );
    router.push("/form");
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
      <FlashList
        data={data}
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
          return (
            <View style={styles.item}>
              <Image
                source={require("@/assets/images/event_r.png")}
                style={{ width: 100, height: 100 }}
              />
              <View>
                <View style={styles.group}>
                  <Label lable="تاریخ : " type="caption" />
                  <Label
                    lable={`${date[1]} ساعت ${date[0]}`}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>

                <View style={styles.group}>
                  <Label lable="کیلومتر : " type="caption" />
                  <Label
                    lable={item.kilometer}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                <View style={styles.group}>
                  <Label lable="محل کار : " type="caption" />
                  <Label
                    lable={item.place}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                <View style={styles.group}>
                  <Label lable="نام مدیر /کارفرما : " type="caption" />
                  <Label
                    lable={item.director}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                <View style={styles.group}>
                  <Label lable="شرح کار: " type="caption" />
                  <Label
                    lable={item.disc}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                <View style={styles.group}>
                  <Label lable="ساعت شروع: " type="caption" />
                  <Label
                    lable={getHourMinute(item.timeStart.toString())}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                <View style={styles.group}>
                  <Label lable="ساعت پایان: " type="caption" />
                  <Label
                    lable={getHourMinute(item.timeStart.toString())}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                <View style={styles.group}>
                  <Label lable="کل ساعات کارکرد: " type="caption" />
                  <Label
                    lable={calculateWorkDuration(item.timeStart, item.timeEnd)}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                {item.disc ? (
                  <View style={styles.group}>
                    <Label lable="توضیحات : " type="caption" />
                    <Label
                      lable={item.disc}
                      type="subheader"
                      stl={{ fontSize: 16 }}
                    />
                  </View>
                ) : null}
              </View>
            </View>
          );
        }}
      />
      <AddCircle presssHandler={addGasHandler} />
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
  },
  group: {
    width: "100%",
    flexDirection: "row-reverse"
  },
  item: {
    width: "100%",
    flexDirection: "row-reverse",
    alignItems: "flex-end",
    backgroundColor: Colors.dark.text_with,
    paddingHorizontal: 10,
    paddingVertical: 15,
    margin: 5,
    borderRadius: 8,
    ...getShadowStyle()
  }
});
