import Colors from "@/constants/Colors";
import { IChangeOilRecord } from "@/interface/technecian";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import Icon from "@expo/vector-icons/FontAwesome6";
import { FlashList } from "@shopify/flash-list";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Label from "./Label";
type Props = {
  data: IChangeOilRecord;
  latestOperationDate: string;
  type?: "tec" | "rep";
};

const ChangeOilComponent = ({
  data,
  latestOperationDate,
  type = "tec"
}: Props) => {
  return (
    <View style={styles.container}>
      <FlashList
        data={[...data.operations].sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          ); // ascending
        })}
        keyExtractor={(item) => item._id.toString()}
        showsVerticalScrollIndicator={false}
        estimatedItemSize={50}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item, index }) => {
          const date = convertToPersianDateTime(item.createdAt).split(" ");
          const isLastDate = item.createdAt === latestOperationDate;
          return (
            <LinearGradient
              colors={[
                !isLastDate ? Colors.dark.background : Colors.dark.ham,
                !isLastDate ? Colors.dark.back_strong_gray : Colors.dark.header
              ]}
              end={{ x: 1, y: -1 }}
              start={{ x: 0, y: 1 }}
              key={item._id}
              style={styles.row}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  borderRadius: 8,
                  borderBottomWidth: 1,
                  borderBottomColor: Colors.dark.background,
                  paddingVertical: 10
                }}
              >
                <View style={styles.group}>
                  <Image
                    source={require("../assets/images/time.png")}
                    style={{ top: 5, width: 48, height: 48 }}
                  />
                  <Label
                    lable={`${date[0]}\n${date[1]}`}
                    type="subheader"
                    stl={{
                      textAlign: "center",
                      lineHeight: 16,
                      fontSize: 16,
                      color: Colors.dark.black
                    }}
                  />
                </View>
                <View style={styles.group}>
                  <Image
                    source={require("../assets/images/meter.png")}
                    style={{ top: 5, width: 48, height: 48 }}
                  />
                  <Label
                    lable={item.kilometer}
                    type="subheader"
                    stl={{
                      textAlign: "center",
                      lineHeight: 20,
                      fontSize: 16,
                      color: Colors.dark.black
                    }}
                  />
                </View>
              </View>
              <View style={styles.item}>
                {item.Services.map((item, index) => {
                  return (
                    <View
                      key={`row_${index}`}
                      style={{
                        justifyContent: "space-between",
                        flexDirection: "row",
                        marginVertical: 3,
                        alignItems: "center"
                      }}
                    >
                      {(index + 1)
                        .toString()
                        .split("")
                        .map((item, index) => (
                          <Icon
                            key={`num_${index}`}
                            name={item}
                            size={22}
                            style={{ opacity: 0.5 }}
                            color={Colors.dark.sub_title}
                          />
                        ))}
                      <View>
                        <Label lable={item.service} type="caption" />
                        <Label
                          lable={item.nameGoods}
                          type="subheader"
                          stl={{
                            color: Colors.dark.black
                          }}
                        />
                      </View>
                      <View
                        style={{
                          justifyContent: "center",
                          alignItems: "center"
                        }}
                      >
                        <Label lable={"قیمت"} type="caption" />
                        <Label
                          lable={`${formatCurrencyIRR(item.fee || "0")}`}
                          type="subheader"
                          stl={{
                            color: Colors.dark.black
                          }}
                        />
                      </View>
                      <View
                        style={{
                          justifyContent: "center",
                          alignItems: "flex-end"
                        }}
                      >
                        <Label
                          lable={item.deline}
                          type="subheader"
                          stl={{
                            color: Colors.dark.black
                          }}
                        />
                        <Label lable={item.needChange} type="caption" />
                      </View>
                    </View>
                  );
                })}
              </View>
            </LinearGradient>
          );
        }}
      />
    </View>
  );
};

export default ChangeOilComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 1
  },
  group: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 5
  },
  row: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: Colors.dark.background,
    marginVertical: 2
  },
  item: {
    paddingVertical: 5,
    paddingHorizontal: 5,
    gap: 5,
    ...getRTLStyle()
  }
});
