import Colors from "@/constants/Colors";
import { Considering, IRequest } from "@/interface/technecian";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";
import Line from "./Line";

type Props = {
  color: any;
  itemData: IRequest;
  index: number;
  pressHandler: (item?: Considering, idrequestItem?: string) => void;
};

const InitialConsiderItem = ({
  color,
  itemData,
  index,
  pressHandler
}: Props) => {
  return (
    <LinearGradient
      colors={color}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: -1 }}
      style={styles.container}
    >
      <View style={styles.wrap}>
        <View style={styles.header}>
          <View style={{ flexDirection: "row" }}>
            {index
              .toString()
              .split("")
              .map((item, index) => (
                <Icon
                  key={`num_${index}`}
                  name={item}
                  size={40}
                  color={Colors.dark.icon_input}
                />
              ))}
          </View>

          <View>
            <Label
              lable={itemData.name}
              type="caption"
              stl={{ color: "#000", fontSize: 17 }}
            />
            <Label
              lable={itemData.description}
              type="subheader"
              stl={{ color: "#000" }}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={() => pressHandler(undefined, itemData._id)}
          style={{
            width: 50,

            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Image
            source={require("@/assets/images/add.png")}
            style={{ width: 40, height: 40 }}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.considering}>
        {itemData.considering.length ? (
          <>
            <Line backgroundColor={color[1]} />
            {itemData.considering.map((consider: Considering, index) => {
              return (
                <TouchableOpacity
                  onPress={() => pressHandler(consider, itemData._id)}
                  key={`consider_${consider._id}`}
                  style={styles.row}
                >
                  <View style={styles.row}>
                    <View style={{ width: 40 }}>
                      <Image
                        source={require("@/assets/images/r_f.png")}
                        style={{ width: 50, height: 50 }}
                        resizeMode="contain"
                      />
                    </View>
                    <View
                      style={{
                        maxWidth: "80%",
                        paddingHorizontal: 10
                      }}
                    >
                      <Label lable={consider.title} type="caption" />
                      <Label lable={itemData.description} type="subheader" />
                      <Label
                        lable={`قیمت کارشناس : $${formatCurrencyIRR(
                          consider.feeRepairman
                        )}`}
                        type="subheader"
                      />
                    </View>
                  </View>
                  <View style={styles.row}>
                    {consider.media
                      ? consider.media.slice(0, 3).map((image, index) => {
                          return (
                            <Image
                              key={`media_${index}}`}
                              source={{ uri: image.path }}
                              style={{
                                width: 40,
                                height: 40,
                                borderRadius: 300,
                                position: "absolute",

                                right: index * -20,
                                ...getShadowStyle()
                              }}
                              resizeMode="cover"
                            />
                          );
                        })
                      : null}
                  </View>
                </TouchableOpacity>
              );
            })}
          </>
        ) : null}
      </View>
    </LinearGradient>
  );
};

export default InitialConsiderItem;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginVertical: 5,
    borderRadius: 18,
    ...getShadowStyle(),
    ...getRTLStyle()
  },
  wrap: {
    width: "100%",
    justifyContent: "space-between",
    flexDirection: "row"
  },
  header: {
    width: "80%",
    flexDirection: "row",
    gap: 10
  },
  considering: {
    paddingHorizontal: 30,
    marginVertical: 10,
    gap: 5
  },
  row: {
    width: "100%",
    paddingLeft: 20,
    flexDirection: "row",
    alignItems: "center"
  }
});
