import HeaderUser from "@/components/Header";
import RepairMenu from "@/components/RepairMenu";
import RMRequestListShow from "@/components/RMRequestListShow";
import Colors from "@/constants/Colors";
import { RepairRequestData } from "@/interface/fleet.interface";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setRequestFleet } from "@/redux/slices/request_fleet.slice";
import { RootState } from "@/redux/store";
import {
  useGetAcceptToRepairingQuery,
  useGetAllConsideringQuery,
  useGetRepairingQuery,
  useGetRequestRMQuery,
  useGetWaitingToAcceptQuery,
  useGetWatingSendMachinQuery
} from "@/services/repairmangApi";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const Dashboar = (props: Props) => {
  const profile = useSelector((state: RootState) => state.profile);

  const { data: req_q, refetch: needRequest } = useGetRequestRMQuery();
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const { data: waitingSendMachin, refetch: watingSend } =
    useGetWatingSendMachinQuery();
  const { data: considering, refetch: refetchConsidering } =
    useGetAllConsideringQuery();
  const { data: waitingAccept, refetch: refetchWaitingAccept } =
    useGetWaitingToAcceptQuery();
  const { data: acceptToRepairing, refetch: refetchAcceptToRepairing } =
    useGetAcceptToRepairingQuery();
  const { data: repairing, refetch: refetchRpairing } = useGetRepairingQuery();
  const dispatch = useDispatch();
  const pressHandler = (item: RepairRequestData) => {
    dispatch(setRequestFleet({ items: item }));
    router.push({
      pathname: "/(repairmanager)/repairmanager/requestpage",
      params: {
        id: item._id
      }
    });
  };
  const resetRefresh = () => {
    dispatch(
      setRefresh({
        isRefresh: false,
        message: ""
      })
    );
  };
  const pressHandlerAcceptRepairing = (item: RepairRequestData) => {
    router.push({
      pathname: "/(repairmanager)/repairmanager/checklistreader",
      params: { requestId: item._id, type: "acceptToRepairing" }
    });
  };
  const reapring = (item: RepairRequestData) => {
    router.push({
      pathname: "/(repairmanager)/repairmanager/repairingworkshop",
      params: {
        requestId: item._id,
        color1: Colors.dark.repairin1,
        color2: Colors.dark.repairin2,
        pelack: JSON.stringify(item.machineDetails.pelack),
        type: "repairing"
      }
    });
  };
  useEffect(() => {
    if (refrehs.isRefresh) {
      switch (refrehs.message) {
        case "refetch_WaitingAccept":
          refetchWaitingAccept();
          refetchAcceptToRepairing();
          resetRefresh();
          break;
        case "refetch_repairing":
          refetchRpairing();
          resetRefresh();
        case "refetch_request":
          needRequest();
          resetRefresh();
        case "refresh_acceptrequest":
          needRequest();
          watingSend();
          resetRefresh();
        case "refresh_considering":
          refetchConsidering();
          resetRefresh();

        default:
          break;
      }
    }
  }, [refrehs]);

  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetchWaitingAccept();
        refetchAcceptToRepairing();
        resetRefresh();
        needRequest();
        watingSend();
        refetchConsidering();
        refetchRpairing();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
  return (
    <>
      {profile ? (
        <HeaderUser
          setting={true}
          name={`${profile.workshop}`}
          username={`${profile.uid.username} - کاربر ${profile?.name}`}
          image={profile.imageprofile ? profile.imageprofile : profile.logo}
        />
      ) : null}
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} style={styles.wrap}>
          {req_q?.length ? (
            <RMRequestListShow
              title="درخواست تعمیر"
              type="درخواست"
              backgrounColor="#B77A00"
              data={req_q}
              pressHandler={pressHandler}
            />
          ) : null}

          {waitingSendMachin?.length ? (
            <RMRequestListShow
              title="در انتظار ارسال ماشین"
              type="انتظار"
              backgrounColor="#9200B7"
              data={waitingSendMachin}
              pressHandler={pressHandler}
            />
          ) : null}
          {considering?.length ? (
            <RMRequestListShow
              title="پذیرش و مشخص کردن تکنسین چکاپ"
              type="پذیرش"
              backgrounColor="#007792"
              data={considering}
              pressHandler={pressHandler}
            />
          ) : null}
          {waitingAccept?.length ? (
            <RMRequestListShow
              title="ارسال چکاپ اولیه به کارفرما"
              type="تعداد"
              backgrounColor="#92008D"
              data={waitingAccept}
              pressHandler={pressHandler}
            />
          ) : null}
          {acceptToRepairing?.length ? (
            <RMRequestListShow
              title="نتیجه چکاپ  کارفرما"
              type="تعداد"
              backgrounColor="#56C025"
              data={acceptToRepairing}
              pressHandler={pressHandlerAcceptRepairing}
            />
          ) : null}
          {repairing?.length ? (
            <RMRequestListShow
              title="درحال تعمیر"
              type="تعداد"
              backgrounColor="#00926D"
              data={repairing}
              pressHandler={reapring}
            />
          ) : null}
          <RepairMenu />
        </ScrollView>
      </View>
    </>
  );
};

export default Dashboar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    justifyContent: "center",
    alignItems: "center"
  },
  wrap: {
    width: "100%"
  }
});
