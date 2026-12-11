import ItemMachinens from "@/components/ItemMachinens";
import React, { useCallback } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import EmptyList from "@/components/EmptyList";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { useRepairedTechnecianQuery } from "@/services/technecianApi";
import { FlashList } from "@shopify/flash-list";
import { router, useFocusEffect } from "expo-router";

type Props = {};

const Repaired = (props: Props) => {
  const { data, isLoading, refetch } = useRepairedTechnecianQuery();
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  const presshandle = (item: any) => {
    router.push({
      pathname: "/(technecian)/technecian/repaircontroller",
      params: {
        requestId: item._id,
        type: "repaired",
        color1: Colors.dark.repairin1,
        color2: Colors.dark.repairin2
      }
    });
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
  return (
    <View style={styles.container}>
      {data && data.length > 0 ? (
        <View style={{ paddingHorizontal: 20, marginBottom: 10 }}>
          <Label lable={`تعمیر شده : ${data?.length}`} type="subheader" />
        </View>
      ) : null}
      {isLoading ? <Loader /> : null}

      {data && data.length > 0 ? (
        <FlashList
          data={data}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={50}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity onPress={() => presshandle(item)}>
                <ItemMachinens
                  kilometer={item.machineDetails.kilometers.kilometer.toString()}
                  model={`${item.machine.type}-${item.machine.model}-${item.machine.description}`}
                  pelak={item.machineDetails.pelack}
                  statuse={""}
                  type={"own"}
                  color={[Colors.dark.repairin1, Colors.dark.repairin2]}
                  iamge={item.machine.image}
                  avatar={{
                    imageprofile: item.repairManagerDetails!.logo,
                    name: item.repairManagerDetails!.workshop
                  }}
                  style={{
                    width: "100%",
                    borderRadius: 0,
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                />
              </TouchableOpacity>
            );
          }}
        />
      ) : null}
      {data && data.length === 0 ? (
        <EmptyList
          title={`تعمیر شده ای  ثبت نشده است`}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
    </View>
  );
};

export default Repaired;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40
  }
});
