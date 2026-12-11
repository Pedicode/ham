import Colors from "@/constants/Colors";
import { RepairRequest } from "@/interface/fleet.interface";
import { Activiation } from "@/interface/repair_item.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useActionStatusFleetMutation } from "@/services/fleetApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { statusReader } from "@/ui/statusReader";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import AccpetAction from "./AccpetAction";
import Label from "./Label";

type Props = {
  index: number;
  data: RepairRequest;
  idr: string;
};

const RepairItem = ({ index, data, idr }: Props) => {
  const dispatch = useDispatch();
  const [actionStatus, { reset, error, isError }] =
    useActionStatusFleetMutation({
      fixedCacheKey: "actionStatus"
    });
  const acceptHandler = (considerId: string, status: string) => {
    const sendRequest = {
      idr,
      idrequestItem: data._id,
      idConsider: considerId,
      status: status
    };
    actionStatus(sendRequest);
    reset();
    router.back();
  };

  const activeHandler = (item: any) => {
    dispatch(
      setSelectBox({
        content: (
          <AccpetAction
            acceptHandler={acceptHandler}
            id={item._id}
            disAcceptHandler={acceptHandler}
          />
        ),
        descript: "",
        title: item.title
      })
    );
    router.push("/selectbox");
  };
  return (
    <LinearGradient
      colors={
        data.status === "disactive"
          ? [Colors.dark.error_icon, Colors.dark.error_icon]
          : [Colors.dark.back_strong_gray, Colors.dark.background]
      }
      end={{ x: 1, y: 0 }}
      start={{ x: 1, y: 0 }}
      style={[
        styles.item,
        {
          opacity: data.status === "disactive" ? 0.5 : 1
        }
      ]}
    >
      {data.status === "disactive" ? (
        <Label
          lable={"درخواست توسط خود شما لفو شده است"}
          type="header"
          stl={{ opacity: 1 }}
        />
      ) : null}

      <View style={{ marginVertical: 10 }}>
        <Label lable="درخواست شما" type="header" />

        <Label lable={`عنوان : ${data.name}`} type="subheader" />
        <Label
          lable={`توضیحات : ${
            data.description ? data.description : "توضیحات ثبت نشده است "
          }`}
          type="subheader"
        />
      </View>
      <View>
        <Label lable="کارشناسی اولیه تعمیرگاه" type="header" />
      </View>
      <View>
        {data.considering &&
          data.considering.map((item, index) => {
            return (
              <TouchableOpacity
                key={item._id.toString()}
                onPress={() => activeHandler(item)}
              >
                <LinearGradient
                  colors={[Colors.dark.card.color2, Colors.dark.card.color1]}
                  end={{ x: 1, y: 0 }}
                  start={{ x: 0, y: 0 }}
                  style={{
                    marginVertical: 10,

                    paddingHorizontal: 10,
                    paddingVertical: 10,
                    borderRadius: 15,
                    ...getShadowStyle()
                  }}
                >
                  <Label
                    lable={`عنوان : ${item.title}`}
                    type="subheader"
                    stl={{ color: "#000", fontSize: 16 }}
                  />
                  <Label
                    lable={`توضیحات : ${item.description}`}
                    type="subheader"
                    stl={{ color: "#000", fontSize: 16 }}
                  />
                  <Label
                    lable={`قیمت اولیه تعمیر : ${formatCurrencyIRR(
                      item.finalfee ? item.finalfee : "0"
                    )}`}
                    type="caption"
                    stl={{
                      color: "#000",
                      fontSize: 16,
                      backgroundColor: Colors.dark.machine_back_org,
                      padding: 5
                    }}
                  />
                  <View style={{ flexDirection: "column", gap: 10 }}>
                    {item.media
                      ? item.media.slice(0, 3).map((image, index) => {
                          return (
                            <View
                              style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 10
                              }}
                            >
                              <Image
                                key={`media_${index}}`}
                                source={{ uri: image.path }}
                                style={{
                                  width: 130,
                                  height: 130,

                                  ...getShadowStyle()
                                }}
                                resizeMode="cover"
                              />
                              <Label
                                lable={item.description}
                                type="subheader"
                              />
                            </View>
                          );
                        })
                      : null}
                  </View>
                  <View style={{ alignItems: "flex-end", marginVertical: 5 }}>
                    <Label
                      lable={`وضعیت: ${statusReader(item.status)}`}
                      type="subheader"
                      stl={{
                        backgroundColor: Colors.dark.machine_back_own,
                        borderRadius: 30,
                        padding: 5,
                        color:
                          item.status === Activiation.UNKNOWN
                            ? Colors.dark.back_blue
                            : item.status === Activiation.ACTIVE
                            ? Colors.dark.success
                            : Colors.dark.error
                      }}
                    />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
      </View>
    </LinearGradient>
  );
};

export default RepairItem;

const styles = StyleSheet.create({
  item: {
    width: "100%",
    marginVertical: 5,
    borderRadius: 5,
    paddingVertical: 20,
    paddingHorizontal: 20,
    ...getShadowStyle(),
    ...getRTLStyle()
  }
});
