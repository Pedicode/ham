import Colors from "@/constants/Colors";
import { Activiation } from "@/interface/repair_item.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import {
  useGetMachineDriverQuery,
  useStatusChangeDriverMutation
} from "@/services/fleetApi";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import ActiveDisactiveAvatar from "./ActiveDisactiveAvatar";
import EditDriver from "./EditDriver";

type Props = {
  id: string;
  item: any;
};

const MachineOfDriver = ({ id, item }: Props) => {
  const { data, refetch, isError, isSuccess } = useGetMachineDriverQuery({
    idderiver: id
  });

  const dispatch = useDispatch();
  useEffect(() => {
    if (data?.length === 0 && isSuccess) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "ماشینی به این راننده تخصیص داده نشده است",
          icon: "file-image",
          title: "لیست ماشن"
        })
      );
      router.back();
    }
  }, [data]);
  const [statusChangeDriver, { reset, error, isSuccess: isSuccessChange }] =
    useStatusChangeDriverMutation({
      fixedCacheKey: "change-drive"
    });
  const statusHandler = (idma: string, status: boolean) => {
    const item = {
      idma: idma,
      iddriver: id,
      status: status ? Activiation.DISACTIVE : Activiation.ACTIVE
    };
    statusChangeDriver(item);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View
        style={{
          flex: 1,
          marginBottom: 30,
          backgroundColor: "#fff",
          padding: 5,
          borderRadius: 10
        }}
      >
        {data && data.length > 0
          ? data.map((item, index) => {
              const ststus = item.driverId
                ? item.driverId.filter((item) => item.uid === id)[0].status
                : "unknown";
              return (
                <ActiveDisactiveAvatar
                  item={item}
                  index={index}
                  status={ststus === "active" ? true : false}
                  statausAction={statusHandler}
                />
              );
            })
          : null}
      </View>
      <EditDriver item={item} />
    </ScrollView>
  );
};

export default MachineOfDriver;

const styles = StyleSheet.create({
  container: {
    width: "100%"
  }
});
