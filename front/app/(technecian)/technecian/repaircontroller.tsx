import CheckReaderItemEdit from "@/components/CheckReaderItemEdit";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import RepairAction from "@/components/RepairAction";
import ShowPelack from "@/components/ShowPelack";
import Colors from "@/constants/Colors";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import {
  useGetOneRepairedTechQuery,
  useGetOneRepairingTechQuery
} from "@/services/technecianApi";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/FontAwesome6";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const repaircontroller = (props: Props) => {
  const param: any = useRoute().params;
  const dispatch = useDispatch();
  const flatListRef = React.useRef<FlatList>(null);
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const { data, isLoading, error, isSuccess } =
    param.type === "repaired"
      ? useGetOneRepairedTechQuery({
          idr: param.requestId
        })
      : useGetOneRepairingTechQuery({
          idr: param.requestId
        });
  const InitialHandler = () => {
    data &&
      dispatch(
        setSelectBox({
          content: (
            <FlatList
              data={data.requestRepairList}
              keyExtractor={(item) => item._id.toString()}
              renderItem={({ item, index }) => {
                return (
                  <CheckReaderItemEdit
                    color={[Colors.dark.header, Colors.dark.header]}
                    itemData={item}
                    index={index + 1}
                    idr={data!._id}
                    type={"technecian"}
                  />
                );
              }}
            />
          ),
          descript: "",
          title: "لیست آیتم های چکاپ اولیه"
        })
      );
    router.push("/selectbox");
  };
  useEffect(() => {
    if (refrehs.isRefresh) {
      if (data) {
        refrehs.isRefresh &&
          dispatch(
            setRefresh({
              isRefresh: false,
              message: ""
            })
          );
        if (!data?.requestRepairList) router.back();
      }
    }
  }, [refrehs, data]);
  return (
    <LinearGradient
      colors={[Colors.dark.card.color1, Colors.dark.card.color2]}
      style={styles.container}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: 0 }}
    >
      <HeaderBack>
        <View style={{ margin: 5, width: "100%", paddingHorizontal: 10 }}>
          {data ? <ShowPelack pelack={data.machineDetails.pelack} /> : null}
        </View>
      </HeaderBack>

      <View style={{ ...getRTLStyle() }}>
        <TouchableOpacity
          onPress={InitialHandler}
          style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
            paddingHorizontal: 20,
            gap: 10,
            marginVertical: 10
          }}
        >
          <Image
            source={require("@/assets/images/checklist.png")}
            style={{ width: 40, height: 40 }}
          />
          <Label lable="سوابق چکاب اولیه" type="caption" />
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 20, ...getRTLStyle() }}>
        <Label
          lable={`شما ${
            (data && data.requestRepairList.length) || 0
          } مورد در لیست دارید :`}
          type="caption"
          stl={{ fontSize: 12 }}
        />
        <ScrollView horizontal>
          {data &&
            data.requestRepairList.map((item, index) => {
              return (
                <TouchableOpacity
                  key={`item_select_${index + 1}`}
                  style={styles.item}
                  onPress={() => {
                    // Trigger the FlatList scroll
                    flatListRef.current?.scrollToIndex({
                      index,
                      animated: true,
                      viewPosition: 0.5 // Center the item
                    });
                  }}
                >
                  <View style={{ flexDirection: "row" }}>
                    {(index + 1)
                      .toString()
                      .split("")
                      .reverse()
                      .map((item, index) => (
                        <Icon
                          key={`num_s_${index}`}
                          name={item}
                          size={40}
                          color={Colors.dark.sub_title}
                        />
                      ))}
                  </View>
                  {item.statusReapirmanager === "finished_repairing" ? (
                    <View style={{ position: "absolute", right: 5 }}>
                      <Image
                        source={require("@/assets/images/ok.png")}
                        style={{ width: 20, height: 20 }}
                      />
                    </View>
                  ) : null}
                  <Label
                    lable={item.name}
                    type="subheader"
                    stl={{
                      fontSize: 12,
                      textAlign: "center",
                      lineHeight: 14,
                      width: 80
                    }}
                    numberOfLines={2}
                  />
                </TouchableOpacity>
              );
            })}
        </ScrollView>
      </View>

      {isLoading && <Loader />}
      {data && (
        <FlatList
          ref={flatListRef}
          data={data.requestRepairList}
          keyExtractor={(item) => item._id.toString()}
          contentContainerStyle={{ paddingBottom: 80 }}
          initialNumToRender={5}
          maxToRenderPerBatch={10}
          windowSize={21}
          ListEmptyComponent={() => (
            <EmptyList
              title={"شما تعمیری ندارید"}
              style={{ marginVertical: 10, flexDirection: "row" }}
            />
          )}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            // const isShow =  item.sta
            return (
              <RepairAction
                color={[Colors.dark.card.color1, Colors.dark.card.color2]}
                itemData={item}
                index={index + 1}
                idr={data._id}
                type={"client"}
              />
            );
          }}
        />
      )}
    </LinearGradient>
  );
};

export default repaircontroller;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1
  },
  row_group: {
    flexDirection: "row",
    gap: 30,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  item: {
    width: 80,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    height: 80,
    borderRadius: 19,
    marginHorizontal: 5
  }
});
