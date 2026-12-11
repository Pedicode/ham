import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import ShowChaingeOilItem from "@/components/ShowChaingeOilItem";
import Colors from "@/constants/Colors";
import { IOperation } from "@/interface/technecian";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useGetChangeOilDriverQuery } from "@/services/driverApi";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const ChaingOil = () => {
  const param: any = useRoute().params;
  const machinId = param?.machinId || "";
  const { data, error, isLoading } = useGetChangeOilDriverQuery(
    { idMachine: machinId },
    {
      refetchOnFocus: true
    }
  );

  const dispatch = useDispatch();

  const showPageResult = (item: IOperation) => {
    dispatch(
      setSelectBox({
        content: <ShowChaingeOilItem itemData={item} />,
        title: "",
        descript: ""
      })
    );
    router.push("/selectbox");
  };

  // مرتب‌سازی و جدا کردن رکوردها
  const sortedData =
    data
      ?.slice()
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ) || [];

  const latestItem = sortedData[0];
  const archiveItems = sortedData.slice(1);

  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="تعویض روغن" type="subheader" />
          <Image
            source={require("@/assets/images/oil.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>

      {isLoading ? <Loader /> : null}

      {/* آخرین بار */}
      {latestItem ? (
        <View style={{ ...getRTLStyle() }}>
          <Label
            lable="آخرین بار تعویض روغن"
            type="caption"
            stl={{ marginVertical: 10, color: Colors.dark.success }}
          />
          <TouchableOpacity
            key={latestItem._id}
            onPress={() => showPageResult(latestItem)}
            style={styles.btn}
          >
            <View style={styles.itemRow}>
              <Label
                lable={`${
                  convertToPersianDateTime(latestItem.createdAt).split(" ")[0]
                } \n ${
                  convertToPersianDateTime(latestItem.createdAt).split(" ")[1]
                }`}
                stl={{ lineHeight: 14, textAlign: "center" }}
                type="body"
              />
              <View style={{ flexDirection: "row", gap: 1 }}>
                <Image
                  source={require("@/assets/images/kilometer_big.png")}
                  style={{ width: 32, height: 32 }}
                />
                <Label lable={latestItem.kilometer.toString()} type="caption" />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* بایگانی */}
      {archiveItems.length > 0 ? (
        <View style={{ ...getRTLStyle() }}>
          <Label
            lable="بایگانی"
            type="caption"
            stl={{ marginVertical: 10, color: Colors.dark.text_org }}
          />
          <FlashList
            data={archiveItems}
            keyExtractor={(item) => item._id.toString()}
            showsVerticalScrollIndicator={false}
            estimatedItemSize={50}
            renderItem={({ item }) => (
              <TouchableOpacity
                key={item._id}
                onPress={() => showPageResult(item)}
                style={styles.btn}
              >
                <View style={styles.itemRow}>
                  <Label
                    lable={`${
                      convertToPersianDateTime(item.createdAt).split(" ")[0]
                    } \n ${
                      convertToPersianDateTime(item.createdAt).split(" ")[1]
                    }`}
                    stl={{ lineHeight: 14, textAlign: "center" }}
                    type="body"
                  />
                  <View style={{ flexDirection: "row", gap: 1 }}>
                    <Image
                      source={require("@/assets/images/kilometer_big.png")}
                      style={{ width: 32, height: 32 }}
                    />
                    <Label lable={item.kilometer.toString()} type="caption" />
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      ) : (
        <EmptyList
          title={`موردی  ثبت نشده است`}
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </View>
  );
};

export default ChaingOil;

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
  btn: {
    backgroundColor: Colors.dark.text_with,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginVertical: 1,
    borderRadius: 8,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: Colors.dark.background
  },
  itemRow: {
    width: "100%",
    flexDirection: "row-reverse",
    justifyContent: "space-between"
  }
});
