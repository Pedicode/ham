import { IEquepmentList, IRepairment } from "@/interface/request.interface";
import { FlashList } from "@shopify/flash-list";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import EmptyList from "./EmptyList";
import ReapirDetialDriver from "./ReapirDetialDriver";
import ShpwEquempmentDriver from "./ShpwEquempmentDriver";
import TabMenu from "./TabMenu";

type Props = {
  equepmentList: IEquepmentList[] | undefined;
  repairment: IRepairment[] | undefined;
  owner: boolean;
};
const tabMent = [
  { id: "tab1", title: "لوازم", baget: 0 },
  { id: "tab2", title: "تعمیرات", baget: 0 }
];

const ShowRepairDriver = ({
  equepmentList,
  repairment,
  owner = true
}: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const tabMent = [
    { id: "tab1", title: "لوازم", baget: equepmentList?.length || 0 },
    { id: "tab2", title: "تعمیرات", baget: repairment?.length || 0 }
  ];

  return (
    <View>
      <TabMenu
        curentTab={currentIndex}
        setCurrentTab={setCurrentIndex}
        menuList={tabMent}
      />
      {currentIndex === 0 && (
        <FlashList
          data={equepmentList}
          estimatedItemSize={100}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item, index }) => {
            return <ShpwEquempmentDriver item={item} owner={true} />;
          }}
        />
      )}
      {currentIndex === 1 ? (
        <FlashList
          data={repairment}
          estimatedItemSize={100}
          keyExtractor={(item) => item._id.toString()}
          ListEmptyComponent={() => (
            <EmptyList
              title="تعمیری ثبت نشده است"
              style={{ flexDirection: "row", justifyContent: "flex-start" }}
            />
          )}
          renderItem={({ item, index }) => {
            return <ReapirDetialDriver item={item} owner={true} />;
          }}
        />
      ) : null}
    </View>
  );
};

export default ShowRepairDriver;

const styles = StyleSheet.create({});
