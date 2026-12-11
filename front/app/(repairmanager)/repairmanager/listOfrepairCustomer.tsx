import Avatar from "@/components/Avatar";
import CornerButton from "@/components/CornerButton";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import ShowPelack from "@/components/ShowPelack";
import Colors from "@/constants/Colors";
import {
  useGetCustomerAmarQuery,
  useListMachineFleeterQuery
} from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

type Props = {};

const ListOfrepairCustomer = (props: Props) => {
  const param: any = useRoute().params;
  const { idFleet, name, logo } = param;
  const {
    data: Amar,
    isLoading: isloadingAmar,
    error
  } = useGetCustomerAmarQuery(
    { idFleet: idFleet },
    {
      refetchOnMountOrArgChange: true
    }
  );

  const {
    data,
    isLoading,
    error: errorData
  } = useListMachineFleeterQuery(
    { idFleet: idFleet },
    { refetchOnMountOrArgChange: true }
  );
  const showDetailMachin = (id: string) => {
    router.push({
      pathname: "/repairmanager/detailofmachine",
      params: {
        id
      }
    });
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View
          style={{
            flexDirection: "row-reverse",
            gap: 10,
            ...getRTLStyle()
          }}
        >
          <Avatar
            item={{
              imageprofile: logo,

              name: ""
            }}
            titile={name}
            index={1}
            cordinate={40}
            styleContainer={{ flexDirection: "row", alignItems: "center" }}
            style={{ alignItems: "center", fontSize: 12 }}
            styleText={{ alignItems: "center" }}
          />
        </View>
      </HeaderBack>
      <View></View>
      <View style={{ margin: 5 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <CornerButton
            image={require("@/assets/images/disactive.png")}
            title={`لغو تعمیر`}
            styleText={{
              fontSize: 12,
              lineHeight: 18,
              textAlign: "center"
            }}
            count={Amar?.cancel_by_requester}
            shadow={false}
            style={{
              backgroundColor: Colors.dark.background,
              borderWidth: 0,
              borderRadius: 0
            }}
          />
          <CornerButton
            image={require("@/assets/images/repair.png")}
            title={`در انتظار تعمیر`}
            styleText={{
              fontSize: 12,
              lineHeight: 18,
              textAlign: "center"
            }}
            count={Amar?.cancel_by_requester}
            shadow={false}
            style={{
              backgroundColor: Colors.dark.background,
              borderWidth: 0,
              borderRadius: 0
            }}
          />
          <CornerButton
            image={require("@/assets/images/ok.png")}
            title={`تعمیر شده`}
            styleText={{
              fontSize: 12,
              lineHeight: 18,
              textAlign: "center"
            }}
            count={Amar?.delivery}
            shadow={false}
            style={{
              backgroundColor: Colors.dark.background,
              borderWidth: 0,
              borderRadius: 0
            }}
          />
          <CornerButton
            image={require("@/assets/images/repairment.png")}
            title={`در حال تعمیر`}
            styleText={{
              fontSize: 12,
              lineHeight: 18,
              textAlign: "center"
            }}
            count={Amar?.repairing}
            shadow={false}
            style={{
              backgroundColor: Colors.dark.background,
              borderWidth: 0,
              borderRadius: 0
            }}
          />
          <CornerButton
            image={require("@/assets/images/delevired.png")}
            title={`تحویلی`}
            styleText={{
              fontSize: 12,
              lineHeight: 18,
              textAlign: "center"
            }}
            count={Amar?.delivered}
            shadow={false}
            style={{
              backgroundColor: Colors.dark.background,
              borderWidth: 0,
              borderRadius: 0
            }}
          />
        </ScrollView>
      </View>

      <View
        style={{
          flex: 1,
          width: "100%",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        {data ? (
          <FlatList
            data={data}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: 10
            }}
            ListEmptyComponent={() => (
              <View
                style={{
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                  paddingVertical: 10
                }}
              >
                <Label lable="ماشینی ثبت نشده است" type="subheader" />
              </View>
            )}
            keyExtractor={(item, index) => `machine_${index}`}
            renderItem={({ item, index }) => {
              return (
                <TouchableOpacity
                  onPress={() => showDetailMachin(item.machineInfo._id)}
                  key={item.machineInfo._id}
                  style={{ width: 300 }}
                >
                  <ShowPelack
                    pelack={item.machineInfo.pelack}
                    style={{
                      top: 0,
                      borderLeftWidth: 0,
                      borderRightWidth: 0,

                      ...getRTLStyle()
                    }}
                  />
                </TouchableOpacity>
              );
            }}
          />
        ) : null}
      </View>
    </View>
  );
};

export default ListOfrepairCustomer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around"
  }
});
