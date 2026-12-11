import AddCircle from "@/components/AddCircle";
import AddGasInfo from "@/components/AddGasInfo";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useGetMachibeGasListQuery } from "@/services/commonApi";
import { getShadowStyle } from "@/ui/shadow";
import { useRoute } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Gas = (props: Props) => {
  const dispatch = useDispatch();

  const param: any = useRoute().params;
  const { data, isSuccess, isLoading } = useGetMachibeGasListQuery({
    idm: param.machinId
  });
  const addGasHandler = () => {
    dispatch(
      setSelectBox({
        content: (
          <AddGasInfo mid={param.machinId} kilometer={param.kilometer} />
        ),
        descript: "",
        title: "فرم مدیرت سوخت"
      })
    );
    router.push("/selectbox");
  };
  return (
    <View style={styles.container}>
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
          return (
            <View style={styles.item}>
              <Image
                source={require("@/assets/images/gas.png")}
                style={{ width: 100, height: 100 }}
              />
              <View>
                <View style={styles.group}>
                  <Label lable="تاریخ سوخت : " type="caption" />
                  <Label
                    lable={`${item.date ? item.date : "نامشخص"} ساعت ${
                      item.time ? item.time : "نامشخص"
                    }`}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
                <View style={styles.group}>
                  <Label lable="مقدار : " type="caption" />
                  <Label
                    lable={`${item.gasamount} لیتر`}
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
                  <Label lable="نام جایگاه : " type="caption" />
                  <Label
                    lable={item.namegasstation}
                    type="subheader"
                    stl={{ fontSize: 16 }}
                  />
                </View>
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
          );
        }}
      />
      <AddCircle presssHandler={addGasHandler} />
    </View>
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
