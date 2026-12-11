import AccpetAction from "@/components/AccpetAction";
import AddDateForm from "@/components/AddDateForm";
import AddRequestFleet from "@/components/AddRequestFleet";
import Avatar from "@/components/Avatar";
import GetUsernameBySearch from "@/components/GetUsernameBySearch";
import HeaderOfRequestFleet from "@/components/HeaderOfRequestFleet";
import InterdusViacle from "@/components/InterdusViacle";
import Label from "@/components/Label";
import RequestItemsControl from "@/components/RequestItemsControl";
import StatusList from "@/components/StatusList";
import Colors from "@/constants/Colors";
import { ISendToRepair, TypeUser } from "@/interface/repair_item.interface";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setFormt } from "@/redux/slices/Form.slice";
import { setNotification } from "@/redux/slices/notification.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import {
  useSendReqRepairMutation,
  useUpdateStatusRequestItemMutation
} from "@/services/fleetApi";
import { getShadowStyle } from "@/ui/shadow";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const requestpage = (props: Props) => {
  const { width } = useWindowDimensions();
  const { items } = useSelector((state: RootState) => state.requestFleet);
  const [usernameRepair, setUsernameRepair] = useState<IResponsSearchUID>({
    _id: "",
    workshop: ""
  });
  const [sendReqRepair, { isLoading, isSuccess }] = useSendReqRepairMutation({
    fixedCacheKey: "up-date"
  });
  const submit = (date: string) => {
    const data: ISendToRepair = {
      date: date,
      idr: items._id,
      idt: usernameRepair._id
    };
    sendReqRepair(data);
    router.back();
  };
  const dispatch = useDispatch();
  const sendHandler = () => {
    if (!usernameRepair.workshop) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا تعمیرگاه را انتخاب کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "درخواست تعمیرات"
        })
      );
      return null;
    }
    dispatch(
      setFormt({
        content: <AddDateForm submit={submit} isLoading={isLoading} />,
        closeEnable: false,
        descript: "لطفا تاریخ ارسال را واد کنید",
        isOpen: true,
        title: "ارسال درخواست به تعمیرگاه"
      })
    );
    router.push("/form");
  };
  const cancelHandler = () => {};
  const addRequestHandler = () => {
    dispatch(
      setFormt({
        content: (
          <AddRequestFleet userRequest={TypeUser.FLEET} idr={items._id} />
        ),
        descript: "",
        title: "ثبت درخواست جدید",
        closeEnable: false,
        isOpen: true
      })
    );
    router.push("/form");
  };
  const [updateStatusRequestItem] = useUpdateStatusRequestItemMutation({
    fixedCacheKey: "shared-update-post"
  });
  const acceptHandler = (idm: string, status: string) => {
    const data = {
      idm,
      idr: items._id,
      status: status
    };
    updateStatusRequestItem(data);
    router.back();
  };

  const actionHandler = (item: any) => {
    switch (items.lastStatus.status) {
      case "request_to_fleet":
        dispatch(
          setSelectBox({
            content: (
              <AccpetAction
                acceptHandler={acceptHandler}
                id={item._id}
                disAcceptHandler={acceptHandler}
              />
            ),
            descript: item.description,
            title: item.name
          })
        );
        router.push("/selectbox");
        break;

      default:
        dispatch(
          setNotification({
            buttonTitle: "",
            color: "red",
            description: "در این مرحله نمی توانید اقدامی انجام دهید ",
            icon: "face-meh-blank",
            isOpen: true,
            title: "تایید / عدم تایید"
          })
        );
        break;
    }
  };
  return (
    <>
      <HeaderOfRequestFleet
        sendHandler={sendHandler}
        cancelHandler={cancelHandler}
        action={items.lastStatus.status === "request_to_fleet" ? true : false}
        sendData={`تاریخ ارسال: ${items.dateAction?.sendToRepairAt} \n ${
          items.dateAction?.acceptanceAt
            ? "تاریخ پذیرش:" + items.dateAction?.acceptanceAt
            : ""
        }`}
        titleOk="ارسال به تعمیرگاه"
        titleCancel="لغو درخواست"
      />
      <View
        style={[
          styles.container,
          {
            flexDirection: width >= 1000 ? "row-reverse" : "column",
            gap: 10
          }
        ]}
      >
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            gap: 10
          }}
        >
          <View style={styles.select_repairmanager}>
            {items.repairManagerDetails ? (
              <View style={styles.repair}>
                <Avatar
                  titile="تعمیرگاه"
                  index={1}
                  item={{
                    name: items.repairManagerDetails.workshop,
                    imageprofile: items.repairManagerDetails.logo
                  }}
                  cordinate={70}
                />
              </View>
            ) : (
              <View style={styles.repair}>
                <Label
                  lable={"انتخاب تعمیرگاه"}
                  type="caption"
                  stl={{ color: Colors.dark.font_org }}
                />
                <GetUsernameBySearch
                  workshop={usernameRepair.workshop || ""}
                  search_title="جستجوی تعمیرگاه"
                  setUsernameRepair={setUsernameRepair}
                  search_desc="نام تعمیرگاه را وارد کنید"
                  type="repairmanagent"
                />
              </View>
            )}
            <InterdusViacle
              driverDetaile={items.driverDetaile}
              machine={items.machine}
              machineDetails={items.machineDetails}
            />
          </View>

          <StatusList label="آخرین وضعیت" status={items.lastStatus} />
        </View>
        <RequestItemsControl
          items={items.requestRepairList}
          description="لطفا بر روی هر آیتم بفشارید و مشخص کنید مورد تایید است یا خیر"
          actionHandler={actionHandler}
        >
          {items.lastStatus.status === "request_to_fleet" ? (
            <View style={{ alignItems: "flex-end" }}>
              <TouchableOpacity
                style={styles.add_req}
                onPress={addRequestHandler}
              >
                <Image
                  source={require("@/assets/images/req_repair.png")}
                  style={styles.img}
                />
                <Label lable="ثبت درخواست جدید" type="subheader" />
              </TouchableOpacity>
            </View>
          ) : null}
        </RequestItemsControl>
      </View>
    </>
  );
};

export default requestpage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 5,
    paddingHorizontal: Platform.OS == "web" ? 30 : 0
  },
  select_repairmanager: {
    width: "100%",
    flexDirection: "row",
    gap: 10
  },
  repair: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,

    paddingHorizontal: 10,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 8
  },
  img: {
    width: 20,
    height: 20
  },
  add_req: {
    flexDirection: "row",
    gap: 5,
    backgroundColor: Colors.dark.background,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 10,
    ...getShadowStyle()
  }
});
