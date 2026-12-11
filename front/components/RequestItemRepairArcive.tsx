import Colors from "@/constants/Colors";
import { RepairItem } from "@/interface/request.interface";
import { statusReader } from "@/ui/statusReader";
import Icon from "@expo/vector-icons/FontAwesome6";
import { FlashList } from "@shopify/flash-list";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import Label from "./Label";
import ShowDetailts from "./ShowDetailts";
import ShowRepairDriver from "./ShowRepairDriver";

type Props = {
  items: RepairItem;
  index: number;
  currenTab: number;
  owner: boolean;
  accept?: boolean;
  idr?: string;
};

const RequestItemRepairArcive = ({
  items,
  index,
  currenTab,
  owner,
  accept,
  idr
}: Props) => {
  // const checkuppresshandle = (item: any) => {
  //   dispatch(
  //     setSelectBox({
  //       content: (
  //         <AccpetAction
  //           acceptHandler={acceptHandler}
  //           id={item._id}
  //           disAcceptHandler={acceptHandler}
  //         />
  //       ),
  //       descript: item.description,
  //       title: item.title
  //     })
  //   );
  //   router.push("/selectbox");
  // };
  return (
    <Animated.View
      entering={FadeIn.delay(index * 500)}
      style={styles.container}
    >
      <View style={styles.wrap}>
        <View style={{ width: "73%" }}>
          <View style={{ flexDirection: "row" }}>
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
            <Label lable={items.name} type="caption" stl={{ fontSize: 14 }} />
          </View>
          <Label
            lable={
              items.description ? items.description : "توضیحی ثبت نشده است"
            }
            type="subheader"
            stl={{ width: "100%" }}
          />
        </View>
        {currenTab === 3 && (
          <View style={{ paddingHorizontal: 5 }}>
            <Label
              lable={`از: ${statusReader(items.userRequest)}`}
              type="subheader"
            />
            <Label
              lable={statusReader(items.status)}
              type="subheader"
              stl={{
                color:
                  items.status === "active"
                    ? Colors.dark.active
                    : items.status === "disactive"
                    ? Colors.dark.error
                    : Colors.dark.unknow,
                fontSize: 11
              }}
            />
          </View>
        )}
      </View>

      {currenTab === 2 && (
        <FlashList
          data={items.considering}
          estimatedItemSize={100}
          keyExtractor={(item) => item._id.toString()}
          // ListEmptyComponent={() => (
          //   <EmptyList cordinatie={100} title="موردی یافت نشد" />
          // )}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity disabled={accept}>
                <ShowDetailts item={item} owner={true} />
              </TouchableOpacity>
            );
          }}
        />
      )}
      {currenTab === 3 && (
        <ShowRepairDriver
          equepmentList={items.equepmentList}
          repairment={items.repairment}
          owner={owner}
        />
      )}
    </Animated.View>
  );
};

export default RequestItemRepairArcive;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 10
  },
  wrap: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10
  }
});
