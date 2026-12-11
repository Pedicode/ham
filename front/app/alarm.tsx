import AddAllarm from "@/components/AddAllarm";
import AddCircle from "@/components/AddCircle";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import { TypeAllarmStatuse } from "@/interface/alarm.i";
import { setFormt } from "@/redux/slices/Form.slice";
import { useGetAlarmQuery } from "@/services/alarm";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime2 } from "@/util/date";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const AlertMachine = (props: Props) => {
  const dispatch = useDispatch();
  const onPresssHandler = () => {
    dispatch(
      setFormt({
        content: <AddAllarm />,
        descript: "",
        title: "هشدار جدید"
      })
    );
    router.push("/form");
  };
  const { data, isLoading, isSuccess } = useGetAlarmQuery(undefined, {
    refetchOnFocus: true
  });
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="هشدارها" type="subheader" />
          <Image
            source={require("@/assets/images/aralm.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View style={styles.wrap}></View>
      {isLoading ? <Loader /> : null}

      <FlashList
        data={data}
        keyExtractor={(item, index) => item._id || `alarm_${index}`}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <EmptyList
            title={`هشداری ثبت نشده است`}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        estimatedItemSize={50}
        renderItem={({ item, index }) => {
          return (
            <View style={styles.item}>
              <Image source={require("@/assets/images/alarm.png")} />
              <View>
                <Label lable={item.message} type="body" numberOfLines={2} />
                <View>
                  <Label
                    lable={
                      item.type === TypeAllarmStatuse.DAILY
                        ? "روزانه"
                        : "تاریخ و ساعت"
                    }
                    type="subheader"
                  />
                  <Label
                    lable={
                      item.type === TypeAllarmStatuse.DAILY
                        ? item.time.split(" ")[1]
                        : `${
                            item.date &&
                            convertToPersianDateTime2(item.date || "").split(
                              " "
                            )[0]
                          } ${item.time.split(" ")[1]}`
                    }
                    type="subheader"
                  />
                </View>
              </View>
            </View>
          );
        }}
      />

      <AddCircle presssHandler={onPresssHandler} />
    </View>
  );
};

export default AlertMachine;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10
  },
  wrap: {
    paddingHorizontal: 10,
    width: "100%",
    ...getRTLStyle()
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
  item: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    ...getRTLStyle()
  }
});
