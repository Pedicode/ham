import React, { useCallback, useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import EmptyList from "@/components/EmptyList";
import FMRequestShowList from "@/components/FMRequestShowList";
import { RepairEnumStatus } from "@/interface/repair_item.interface";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setRequestFleet } from "@/redux/slices/request_fleet.slice";
import { RootState } from "@/redux/store";
import {
  useGetAllRequestQuery,
  useGetAllRequestToRepairQuery,
  useGetAllRequestWatingQuery,
  useGetAllRequestWatingSendMachineQuery,
  useGetWorkShopPlaceQuery,
} from "@/services/fleetApi";
import { router, useFocusEffect } from "expo-router";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const Events = (props: Props) => {
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  const dispatch = useDispatch();
  const { data: ReqWating, refetch: refetchReqWating } =
    useGetAllRequestWatingQuery();
  const { data: req, refetch: reqRefetch } = useGetAllRequestQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const { data: repair, refetch: repairRefetch } =
    useGetAllRequestToRepairQuery();
  const { data: reqSendMachine } = useGetAllRequestWatingSendMachineQuery(
    undefined,
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    },
  );
  const { data: worksop, refetch: refetchWorksop } = useGetWorkShopPlaceQuery(
    undefined,
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    },
  );

  useEffect(() => {
    if (refrehs.isRefresh) {
      switch (refrehs.message) {
        case "refetch_Worksop":
          refetchWorksop();
          refetchReqWating();
          dispatch(
            setRefresh({
              isRefresh: false,
              message: "",
            }),
          );
          break;
        case "refetch_ReqWating":
          reqRefetch();
          refetchWorksop();
          refetchReqWating();
        case "refetch_sendAccept":
          repairRefetch();
          refetchWorksop();
          refetchReqWating();
        default:
          break;
      }
    }
  }, [refrehs]);

  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        reqRefetch();
        refetchWorksop();
        refetchReqWating();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus]),
  );
  const action = (item: any) => {
    switch (item.lastStatus.status) {
      case RepairEnumStatus.SEND_CHEKLIST_FOR_ACCEPT:
        router.push({
          pathname: `/(fleetmanager)/fleetmanager/checkupFleeter`,
          params: { id: item._id },
        });
        break;
      default:
        dispatch(setRequestFleet({ items: item }));
        router.push(`/(fleetmanager)/fleetmanager/requestpage`);
        break;
    }
  };
  return (
    <View
      style={{
        flex: 1,
        gap: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {ReqWating?.length == 0 &&
        req?.length == 0 &&
        repair?.length == 0 &&
        reqSendMachine?.length == 0 &&
        worksop?.length == 0 ? (
          <EmptyList
            title={`رویدادی ثبت نشده است`}
            style={{ width: "100%", height: "100%" }}
          />
        ) : null}
        {ReqWating?.length ? (
          <FMRequestShowList
            title="نیاز تایید جهت تعمیر"
            backgroundColor="#110092"
            empty="درخواستی ثبت نشده است"
            data={ReqWating}
            action={action}
          />
        ) : null}
        {req?.length ? (
          <FMRequestShowList
            title="درخواست های تعمیر از طرف راننده"
            backgroundColor="#B77A00"
            empty="درخواستی ثبت نشده است"
            data={req}
            action={action}
          />
        ) : null}
        {repair?.length ? (
          <FMRequestShowList
            title="درخواست های ارسالی به تعمیرگاه"
            backgroundColor="#007792"
            empty="درخواستی ثبت نشده است"
            data={repair}
            action={action}
          />
        ) : null}
        {reqSendMachine?.length ? (
          <FMRequestShowList
            title="دریافت از سمت تعمیرگاه و در انتظار ارسال وسیله"
            backgroundColor="#9200B7"
            empty="درخواستی ثبت نشده است"
            data={reqSendMachine}
            action={action}
          />
        ) : null}
        {worksop?.length ? (
          <FMRequestShowList
            title="پذیرش تعمیرگاه و بررسی"
            backgroundColor="#819200"
            empty="درخواستی ثبت نشده است"
            data={worksop}
            action={action}
          />
        ) : null}
      </ScrollView>
    </View>
  );
};

export default Events;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 60,
    flex: 1,
    paddingBottom: 50,
  },
});
