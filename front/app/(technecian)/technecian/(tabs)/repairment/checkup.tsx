import EmptyList from "@/components/EmptyList";
import ItemMachinens from "@/components/ItemMachinens";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setRequestFleet } from "@/redux/slices/request_fleet.slice";
import { RootState } from "@/redux/store";
import { useGetAllCheckupQuery } from "@/services/technecianApi";
import { FlashList } from "@shopify/flash-list";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const Checkup = (props: Props) => {
  const { data, isLoading, refetch } = useGetAllCheckupQuery();
  const dispatch = useDispatch();
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  const presshandle = (item: any) => {
    dispatch(setRequestFleet({ items: item }));
    router.push({
      pathname: "/(technecian)/technecian/checupitem"
    });
  };

  useEffect(() => {
    if (refrehs.isRefresh) {
      switch (refrehs.message) {
        case "refetch_finishedCehecup":
          refetch();
          dispatch(
            setRefresh({
              isRefresh: false,
              message: ""
            })
          );
          break;
        default:
          break;
      }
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
    }, [isNotFocus])
  );
  return (
    <View style={styles.container}>
      {data && data.length > 0 ? (
        <View style={{ paddingHorizontal: 20, marginBottom: 10 }}>
          <Label lable={`چکاپ اولیه شده : ${data?.length}`} type="subheader" />
        </View>
      ) : null}

      {isLoading ? <Loader /> : null}
      {data && data.length > 0 ? (
        <FlashList
          data={data}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity onPress={() => presshandle(item)}>
                <ItemMachinens
                  kilometer={item.machineDetails.kilometers.kilometer.toString()}
                  model={`${item.machine.type}-${item.machine.model}-${item.machine.description}`}
                  pelak={item.machineDetails.pelack}
                  statuse={""}
                  type={"own"}
                  iamge={item.machine.image}
                  avatar={{
                    imageprofile: item.repairManagerDetails.logo,
                    name: item.repairManagerDetails.workshop
                  }}
                  style={{
                    borderRadius: 0,
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                />
              </TouchableOpacity>
            );
          }}
          contentContainerStyle={styles.listContent}
        />
      ) : null}
      {data && data.length === 0 ? (
        <EmptyList
          title={`چکابی ثبت نشده است`}
          style={{ width: "100%", height: "100%" }}
        />
      ) : null}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20
  },
  listContent: {}
});
export default Checkup;
