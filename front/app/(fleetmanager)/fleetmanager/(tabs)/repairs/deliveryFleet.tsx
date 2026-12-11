import EmptyList from "@/components/EmptyList";
import ItemMachinens from "@/components/ItemMachinens";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setRequestFleet } from "@/redux/slices/request_fleet.slice";
import { RootState } from "@/redux/store";
import { useGetAllRequestDeliveringQuery } from "@/services/fleetApi";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const DeliveryFleet = (props: Props) => {
  const { data, isError, isFetching, isLoading, refetch, error } =
    useGetAllRequestDeliveringQuery();
  const dispatch = useDispatch();

  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const [isNotFocus, setIsNotFocus] = React.useState(false);
  const presshandle = (item: any) => {
    dispatch(setRequestFleet({ items: item }));
    router.push({
      pathname: "/fleetmanager/detailsrepair",
      params: {
        requestId: item._id,
        type: "repairing",
        color1: Colors.dark.repairin1,
        // 使用useEffect监听refrehs.isRefresh状态，如果为true，则调用refetch函数
        color2: Colors.dark.repairin2,
      },
    });
  };

  useEffect(() => {
    if (refrehs.isRefresh) {
      switch (refrehs.message) {
        case "refetch_repairing":
          refetch();
        default:
          break;
      }
      dispatch(
        setRefresh({
          isRefresh: false,
          message: "",
        }),
      );
    }
  }, [refrehs]);

  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus]),
  );
  const { width } = Dimensions.get("window");
  const number = width > 400 ? Math.floor((width - 40) / 300) - 1 : 1;

  return (
    <View style={styles.container}>
      {isLoading ? <Loader /> : null}

      <FlatList
        data={data}
        keyExtractor={(item) => item._id.toString()}
        numColumns={number}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          gap: 10,
          paddingBottom: 50,
        }}
        ListEmptyComponent={() => (
          <EmptyList
            title={`ماشین تعمیر  شده ای جهت تحویل ثبت نشده است`}
            style={{ width: "100%", height: "100%" }}
            textStyle={{
              textAlign: "left",
            }}
          />
        )}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity
              onPress={() => presshandle(item)}
              style={{
                marginTop: 20,
                paddingHorizontal: width > 400 ? 10 : 0,
              }}
            >
              <ItemMachinens
                kilometer={item.machineDetails.kilometers.kilometer.toString()}
                model={`${item.machine.type}-${item.machine.model}-${item.machine.description}`}
                pelak={item.machineDetails.pelack}
                statuse={""}
                type={"own"}
                color={[Colors.dark.repairin1, Colors.dark.repairin2]}
                iamge={item.machine.image}
                avatar={{
                  imageprofile: item.fleetManagerDetails
                    ? item.fleetManagerDetails.logo
                    : item.driverDetaile.imageprofile,
                  name: item.fleetManagerDetails
                    ? item.fleetManagerDetails!.workshop
                    : item.driverDetaile.name,
                }}
                style={{
                  width: "100%",
                  borderRadius: 0,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default DeliveryFleet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});
