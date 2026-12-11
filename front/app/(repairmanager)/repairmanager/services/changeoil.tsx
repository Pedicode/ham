import CornerButton from "@/components/CornerButton";
import EmptyList from "@/components/EmptyList";
import GroupBox from "@/components/GroupBox";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Pelack from "@/components/Pelack";
import RecordOilApprove from "@/components/RecordOilApprove";
import ShowRecordChangeOil from "@/components/ShowRecordChangeOil";
import { IChangeOilRecord } from "@/interface/technecian";
import { setChangeOil } from "@/redux/slices/changeOil.slice";
import { setFormt } from "@/redux/slices/Form.slice";
import {
  useGetAllChangeOilRepQuery,
  useGetChangeOilNeedAproveRepQuery
} from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Changeoil = (props: Props) => {
  const [pelack, setPelack] = useState<Array<string>>([]);
  const [search, setSearch] = useState<IChangeOilRecord[]>([]);

  const {
    data: approve,
    isLoading,
    isError
  } = useGetChangeOilNeedAproveRepQuery(undefined, {
    pollingInterval: 3000,
    refetchOnFocus: true,
    refetchOnReconnect: true
  });
  const {
    data: listChaingeOil,
    isLoading: isLoadingList,
    isError: isErrorList
  } = useGetAllChangeOilRepQuery();

  const dispatch = useDispatch();
  const approveChaingeOil = (item: any) => {
    dispatch(
      setFormt({
        content: <RecordOilApprove item={item} />,
        title: "تایید تعویض روغن",
        descript: item.workshop ? item.workshop : "شخصی"
      })
    );
    router.push("/form");
  };
  const showPageResult = (item: any) => {
    dispatch(setChangeOil(item));
    router.push("/repairmanager/changeOilpage");
  };
  useEffect(() => {
    pelack.join("").length === 8
      ? setSearch(() =>
          listChaingeOil!.filter(
            (item) => item.pelack.join("") === pelack.join("")
          )
        )
      : setSearch(() => []);
  }, [pelack]);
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
      <View style={styles.wrap}>
        <GroupBox lable="تایید و ارسال به کارفرما">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {approve && approve.length > 0 ? (
              approve?.map((item, index) => {
                return (
                  <CornerButton
                    key={item._id}
                    image={require("@/assets/images/oil-change.png")}
                    title={`${item.pelack[3]} ${item.pelack[2]}${item.pelack[1]} ${item.pelack[0]}`}
                    onPress={approveChaingeOil.bind(this, item)}
                  />
                );
              })
            ) : (
              <Label lable={"موردی یافت نشد"} type="subheader" />
            )}
          </ScrollView>
        </GroupBox>
      </View>
      <View style={{ flex: 2, paddingHorizontal: 10 }}>
        <View style={{ top: -16 }}>
          <Pelack setPelack={setPelack} label="جستجو" type="subheader" />
        </View>

        <FlashList
          data={search.length > 0 ? search : listChaingeOil}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          ListEmptyComponent={() => (
            <EmptyList
              title={`سرویسی ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          contentContainerStyle={{ paddingVertical: 10 }}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                key={item._id}
                style={{ marginVertical: 5 }}
                onPress={() => showPageResult(item)}
              >
                <ShowRecordChangeOil
                  count={item.operationCount}
                  lastDate={item.latestOperationDate || ""}
                  pelack={item.pelack}
                />
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
};

export default Changeoil;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  wrap: {
    paddingHorizontal: 20,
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
  }
});
