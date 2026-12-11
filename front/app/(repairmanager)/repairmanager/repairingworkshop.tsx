import CheckReaderItemEdit from "@/components/CheckReaderItemEdit";
import Confirm from "@/components/Confirm";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import RepairAction from "@/components/RepairAction";
import ShowPelack from "@/components/ShowPelack";
import Colors from "@/constants/Colors";
import { RepairEnumStatus } from "@/interface/repair_item.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import {
  useDeliveryMutation,
  useRepairingQuery
} from "@/services/repairmangApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/FontAwesome6";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const repairingworkshop = (props: Props) => {
  const param: any = useRoute().params;
  const dispatch = useDispatch();
  const [delivery, { isSuccess, reset }] = useDeliveryMutation({
    fixedCacheKey: "delivery-key"
  });
  const { data, isLoading, error, refetch } = useRepairingQuery({
    idrequest: param.requestId
  });
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  const flatListRef = React.useRef<FlatList>(null);
  // const [
  //   actionRequest,
  //   { data: actionData, isLoading: actionLoading, error: actionError }
  // ] = useActionRequestMutation({
  //   fixedCacheKey: "upd-key"
  // });
  const InitialHandler = () => {
    dispatch(
      setSelectBox({
        content: (
          <>
            <View style={{ ...getRTLStyle() }}>
              <View style={styles.row_group}>
                <View>
                  <Label
                    lable={"براورد هزینه تایید کارفرما"}
                    type="caption"
                    stl={{
                      paddingRight: 10,
                      fontSize: 14
                    }}
                  />
                </View>
                <Label
                  lable={formatCurrencyIRR(data?.totalFinalFeeAfter || 0)}
                  type="caption"
                />
              </View>
              <View style={styles.row_group}>
                <Label
                  lable={"براورد هزینه اولیه شما "}
                  type="subheader"
                  stl={{ color: "#000", paddingRight: 10 }}
                />
                <Label
                  lable={formatCurrencyIRR(data?.totalFinalFee || 0)}
                  type="caption"
                  stl={{ color: "#000" }}
                />
              </View>
            </View>
            {data ? (
              <FlatList
                data={data.request.requestRepairList}
                keyExtractor={(item) => item._id.toString()}
                renderItem={({ item, index }) => {
                  return (
                    <CheckReaderItemEdit
                      color={[Colors.dark.card.color2, Colors.dark.card.color1]}
                      itemData={item}
                      index={index + 1}
                      idr={data!.request._id}
                      type={"repairmanager"}
                    />
                  );
                }}
              />
            ) : null}
          </>
        ),
        descript: "",
        title: "لیست آیتم های چکاپ اولیه"
      })
    );
    router.push("/selectbox");
  };
  const confirm = () => {
    if (data) {
      const sendRequest = {
        idr: data.request._id,
        status:
          param.type == "delivery"
            ? RepairEnumStatus.DELIVERED
            : RepairEnumStatus.DELIVERING
      };
      delivery(sendRequest);

      // router.push("/(repairmanager)/repairmanager/(tabs)/repairment");
    }
  };
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.push("/repairmanager/repairment/repairing");
    }
  }, [isSuccess]);
  const showFinantioanl = () => {
    dispatch(
      setSelectBox({
        content: (
          <View style={{ marginVertical: 20, ...getRTLStyle() }}>
            <View style={{ paddingHorizontal: 20 }}>
              <Label
                lable={"لوازم"}
                type="caption"
                stl={{ color: Colors.dark.font_org }}
              />
              <View style={styles.row_group}>
                <View>
                  <Label
                    lable={"جمع کل قیمت نهایی"}
                    type="caption"
                    stl={{
                      paddingRight: 10,
                      fontSize: 14,
                      color: Colors.dark.font_org
                    }}
                  />
                </View>
                <Label
                  lable={formatCurrencyIRR(data?.feeEquempment.final || 0)}
                  type="caption"
                />
              </View>
              <View style={styles.row_group}>
                <Label
                  lable={"جمع کل قیمت اولیه "}
                  type="subheader"
                  stl={{ color: Colors.dark.font_org, paddingRight: 10 }}
                />
                <Label
                  lable={formatCurrencyIRR(data?.feeEquempment.organ || 0)}
                  type="caption"
                />
              </View>
            </View>
            <View style={{ paddingHorizontal: 20 }}>
              <Label
                lable={"تعمیرات"}
                type="caption"
                stl={{ color: Colors.dark.font_org }}
              />
              <View style={styles.row_group}>
                <View>
                  <Label
                    lable={"جمع کل قیمت نهایی"}
                    type="caption"
                    stl={{
                      paddingRight: 10,
                      fontSize: 14
                    }}
                  />
                </View>
                <Label
                  lable={formatCurrencyIRR(data?.feeRepairing.final || 0)}
                  type="caption"
                  stl={{
                    paddingRight: 10,
                    fontSize: 14,
                    color: Colors.dark.font_org
                  }}
                />
              </View>
              <View style={styles.row_group}>
                <Label
                  lable={"جمع کل قیمت تکنسین "}
                  type="subheader"
                  stl={{ paddingRight: 10 }}
                />
                <Label
                  lable={formatCurrencyIRR(data?.feeRepairing.tecknecian || 0)}
                  type="caption"
                />
              </View>

              <View
                style={[
                  styles.row_group,
                  {
                    backgroundColor: "#fff6beff"
                  }
                ]}
              >
                <Label
                  lable={"جمع کل"}
                  type="subheader"
                  stl={{ paddingRight: 10 }}
                />
                {data?.feeRepairing.final && data?.feeEquempment.final ? (
                  <Label
                    lable={formatCurrencyIRR(
                      +data.feeRepairing.final + +data.feeEquempment.final || 0
                    )}
                    type="caption"
                  />
                ) : (
                  "0"
                )}
              </View>
            </View>
          </View>
        ),
        descript: "",
        title: "حسابداری"
      })
    );
    router.push("/selectbox");
  };
  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
  const RepairActionMemo = React.memo(RepairAction);
  const getMachine = () => {
    router.push({
      pathname: "/(repairmanager)/repairmanager/acceptmachin",
      params: {
        idr: param.requestId
      }
    });
  };

  return (
    <LinearGradient
      colors={[Colors.dark.card.color1, Colors.dark.card.color2]}
      style={styles.container}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: 0 }}
    >
      <HeaderBack>
        <View style={{ flexDirection: "row-reverse", gap: 15 }}>
          <TouchableOpacity style={styles.btn} onPress={showFinantioanl}>
            <Icon
              name="circle-dollar-to-slot"
              size={32}
              color={Colors.dark.icon_input}
            />
            <Label
              lable={"حسابداری"}
              type="caption"
              stl={{ fontSize: 10, top: -5 }}
            />
            {/* <Label lable={"ثبت نهایی"} type="caption" stl={{ color: "#000" }} /> */}
          </TouchableOpacity>
          <TouchableOpacity onPress={InitialHandler} style={styles.btn}>
            <Image
              source={require("@/assets/images/checklist.png")}
              style={{ width: 32, height: 32 }}
            />
            <Label
              lable={"چکاپ"}
              type="caption"
              stl={{ fontSize: 10, top: -5 }}
            />
          </TouchableOpacity>
          {param.type === "repairing" ? (
            <TouchableOpacity
              style={styles.btn}
              onPress={() => {
                dispatch(
                  setSelectBox({
                    content: <Confirm ConfirmHandler={confirm} />,
                    descript: "",
                    title: "اعلام تعمیر و تحویل به کارفرما"
                  })
                );
                router.push("/selectbox");
              }}
            >
              <Icon name="hand" size={32} />
              <Label
                lable={"اعلام اتمام تعمیر"}
                type="caption"
                stl={{ fontSize: 10, top: -5 }}
              />
            </TouchableOpacity>
          ) : null}
          {param.type === "delivery" ? (
            <>
              <TouchableOpacity style={styles.btn} onPress={getMachine}>
                <Icon name={"truck-medical"} size={32} />
                <Label
                  lable="فرم خروج ماشین"
                  type="caption"
                  stl={{ fontSize: 12, top: -5 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btn}
                onPress={() => {
                  dispatch(
                    setSelectBox({
                      content: <Confirm ConfirmHandler={confirm} />,
                      descript: "",
                      title: "ثبت تحویلی"
                    })
                  );
                  router.push("/selectbox");
                }}
              >
                <Icon name="handshake" size={32} color={Colors.dark.active} />
                <Label
                  lable={"ثبت اعلان تحویل"}
                  type="caption"
                  stl={{ color: Colors.dark.active, fontSize: 10, top: -5 }}
                />
              </TouchableOpacity>
            </>
          ) : null}
        </View>
      </HeaderBack>
      <ShowPelack pelack={JSON.parse(param?.pelack || "[]")} />
      <View style={{ paddingHorizontal: 10 }}>
        {data ? (
          <>
            <Label
              lable={`شما ${data.request.requestRepairList.length} مورد برای بررسی دارید مراحل در زیر آورده شده اند`}
              type="caption"
              stl={{ fontSize: 12 }}
            />
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {data.request.requestRepairList.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={`item_select_${index + 1}`}
                    style={styles.item}
                    onPress={() => {
                      // Trigger the FlatList scroll
                      flatListRef.current?.scrollToIndex({
                        index,
                        animated: true,
                        viewPosition: 0.1 // Center the item
                      });
                    }}
                  >
                    <View style={{ flexDirection: "row" }}>
                      {(index + 1)
                        .toString()
                        .split("")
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
                        <Icon name="check" size={20} color="#FF00E6" />
                      </View>
                    ) : (
                      ""
                    )}
                    <Label
                      lable={item.name}
                      type="caption"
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
          </>
        ) : null}
      </View>
      {isLoading && <Loader />}
      {data && (
        <FlatList
          ref={flatListRef}
          data={data.request.requestRepairList}
          contentContainerStyle={{
            paddingBottom: 100
          }}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item, index }) => {
            return (
              <RepairActionMemo
                key={item._id.toString()}
                color={[Colors.dark.card.color2, Colors.dark.card.color1]}
                itemData={item}
                index={index + 1}
                idr={data.request._id}
                type={"admin"}
              />
            );
          }}
        />
      )}
    </LinearGradient>
  );
};

export default repairingworkshop;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1
  },
  item: {
    width: 80,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    height: 80,
    borderRadius: 19,
    marginHorizontal: 5
  },
  row_group: {
    flexDirection: "row",
    gap: 30,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  btn: {
    justifyContent: "center",
    alignItems: "center"
  }
});
