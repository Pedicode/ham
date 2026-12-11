import React from "react";
import { Platform, StyleSheet, useWindowDimensions, View } from "react-native";
import { useDispatch } from "react-redux";

import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";

import AddDateForm from "@/components/AddDateForm";
import ChoseTechnecianForRepar from "@/components/ChoseTechnecianForRepar";
import HeaderOfRequestFleet from "@/components/HeaderOfRequestFleet";
import ItemMachinens from "@/components/ItemMachinens";
import RequestItemsControl from "@/components/RequestItemsControl";
import StatusList from "@/components/StatusList";
import { Activiation } from "@/interface/repair_item.interface";
import { setFormt } from "@/redux/slices/Form.slice";
import { setNotification } from "@/redux/slices/notification.slice";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import {
  useAcceptMachineMutation,
  useActionRequestMutation,
  useGetAllConsideringByIdQuery
} from "@/services/repairmangApi";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";

type Props = {};
const statuscheck = [
  "accept_by_fleetrmanager_send_date",
  "accept_by_repairmanager_send_date",
  "request_by_driver_send_date",
  "accept_by_repairmanager_send_machine",
  "request_to_repairmanager",
  "accept_repair_checking"
];
const RequestPageShow = (prop: Props) => {
  const { width } = useWindowDimensions();
  const param: any = useRoute().params;

  // const { items } = useSelector((state: RootState) => state.requestFleet);
  const {
    data: items,
    refetch: refetchConsidering,
    isSuccess: isSuccessConsidering,
    error: errorConsidering,
    isError
  } = useGetAllConsideringByIdQuery({
    idr: param.id
  });
  const dispatch = useDispatch();
  const [actionRequest, { isSuccess, error: errordate }] =
    useActionRequestMutation({
      fixedCacheKey: "up-key"
    });

  const [acceptMachine, { isLoading, isSuccess: isSuccesdate, error }] =
    useAcceptMachineMutation({
      fixedCacheKey: "up-key"
    });
  let data: any = {
    idr: items?._id,
    status: ""
  };
  const submit = (date: string) => {
    data.status = "accept_repair_checking";
    data.date = date;
    acceptMachine(data);
    dispatch(
      setRefresh({
        isRefresh: true,
        message: "refresh_considering"
      })
    );

    router.back();
  };
  const sendHandler = () => {
    switch (items?.lastStatus.status) {
      case "accept_by_fleetrmanager_send_date":
        data.status = "accept_by_repairmanager_send_date";
        actionRequest(data);
        dispatch(
          setRefresh({
            isRefresh: true,
            message: "refresh_acceptrequest"
          })
        );
        router.back();
        break;
      case "request_by_driver_send_date":
        data.status = "accept_by_repairmanager_send_machine";
        actionRequest(data);
        dispatch(
          setRefresh({
            isRefresh: true,
            message: "refresh_acceptrequest"
          })
        );
        router.back();
        break;
      case "request_to_repairmanager":
        data.status = "accept_by_repairmanager_send_date";
        dispatch(
          setRefresh({
            isRefresh: true,
            message: "refresh_acceptrequest"
          })
        );
        actionRequest(data);
        router.back();
        break;
      case "accept_by_repairmanager_send_date":
        dispatch(
          setFormt({
            content: <AddDateForm submit={submit} isLoading={isLoading} />,
            descript: "لطفا تاریخ ورود وسیله به کارگاه را مشخص کنید",
            title: "پذیرش ماشین",
            closeEnable: false,
            isOpen: false
          })
        );
        router.push("/form");
        break;
      case "accept_by_repairmanager_send_machine":
        dispatch(
          setFormt({
            content: <AddDateForm submit={submit} isLoading={isLoading} />,
            descript: "لطفا تاریخ ورود وسیله به کارگاه را مشخص کنید",
            title: "پذیرش ماشین",
            closeEnable: false,
            isOpen: false
          })
        );
        router.push("/form");
        break;
      case "accept_repair_checking":
        router.push({
          pathname: "/(repairmanager)/repairmanager/checklistreader",
          params: { requestId: items._id, type: "repairmanager" }
        });
        break;
      default:
        break;
    }
  };

  const cancelHandler = () => {
    data.status = "not_acceptable_by_repairmanager";
    actionRequest(data);
    router.back();
  };
  const actionHandler = (item: any) => {
    if (item.status === "disactive") {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "این درخواست قبلا رد شده است",
          icon: "file-image",
          title: "تخصیص تکنسین"
        })
      );
      return;
    }

    switch (items?.lastStatus.status) {
      case "accept_repair_checking":
        if (item.statusReapirmanager === Activiation.INITIAL_CONSIDERING) {
          dispatch(
            setSelectBox({
              content: (
                <ChoseTechnecianForRepar
                  item={item._id}
                  idr={items._id}
                  selected={item.uidTechnicianDetails}
                />
              ),
              descript: item.description,
              title: item.name
            })
          );
          router.push("/selectbox");
        } else if (
          item.statusReapirmanager === Activiation.FINISHED_INITIAL_CONSIDERING
        ) {
          dispatch(
            setNotification({
              buttonTitle: "",
              color: "green",
              description:
                "چکاپ توسط تکنسین انجام شده و در انتظار نظر مدیر تعمیرات است",
              icon: "check",
              isOpen: true,
              title: "چکاپ"
            })
          );
        }
        break;

      default:
        dispatch(
          setNotification({
            buttonTitle: "",
            color: "red",
            description:
              "پس از حضور وسیله در کارگاه هنگام پذیرش می توانید تکنسین مربوطه را مشخص کنید",
            icon: "face-meh-blank",
            isOpen: true,
            title: "تایید / عدم تایید"
          })
        );
        break;
    }
  };
  const dateAction =
    items && items?.dateAction
      ? `تاریخ ارسال: ${items?.dateAction?.sendToRepairAt} \n ${
          items.dateAction.acceptanceAt
            ? "تاریخ پذیرش:" + items?.dateAction?.acceptanceAt
            : null
        }`
      : "";

  return (
    <>
      <HeaderOfRequestFleet
        sendHandler={sendHandler}
        cancelHandler={cancelHandler}
        sendData={dateAction}
        action={
          statuscheck.includes(items?.lastStatus.status || "") ? true : false
        }
        titleOk={
          items?.lastStatus.status === "accept_repair_checking"
            ? "چکاپ"
            : items?.lastStatus.status === "request_by_driver_send_date"
            ? "ارسال کن"
            : items?.lastStatus.status === "accept_by_fleetrmanager_send_date"
            ? "درخواست پذیرفته می شود"
            : "ماشین در کارگاه می باشد"
        }
        imageOk={
          items?.lastStatus.status === "accept_repair_checking"
            ? require("@/assets/images/checklist.png")
            : require("@/assets/images/accept.png")
        }
        titleCancel={
          items?.lastStatus.status === "accept_repair_checking"
            ? ""
            : "عدم پذیرش"
        }
      />
      {items && isSuccessConsidering ? (
        <View style={[styles.container]}>
          <ItemMachinens
            kilometer={
              items?.machineDetails.kilometers.kilometer.toString() || "0"
            }
            model={`${items?.machine.type}-${items?.machine.model}-${items?.machine.description}`}
            pelak={items?.machineDetails.pelack || []}
            statuse={
              items && items?.dateAction?.sendToRepairAt
                ? `تاریخ حضور ${items.dateAction.sendToRepairAt}`
                : ""
            }
            type={"own"}
            iamge={items?.machine?.image || ""}
            driver=""
            avatar={{
              name: items?.fleetManagerDetails
                ? items?.fleetManagerDetails.workshop
                : items?.driverDetaile.name
                ? items?.driverDetaile.name
                : "",
              imageprofile: items?.fleetManagerDetails
                ? items?.fleetManagerDetails.logo
                : items?.driverDetaile.imageprofile
                ? items?.driverDetaile.imageprofile
                : ""
            }}
          />
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              gap: 10
            }}
          >
            <StatusList label="آخرین وضعیت" status={items?.lastStatus!} />
          </View>
          <RequestItemsControl
            items={items?.requestRepairList || []}
            actionHandler={actionHandler}
            description={
              "لطفا بر روی هر آیتم بفشارید و تکنسین مورد نظر را انتخاب کنید"
            }
          />
        </View>
      ) : null}
    </>
  );
};

export default RequestPageShow;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    gap: 5,
    paddingVertical: 10,
    paddingHorizontal: Platform.OS == "web" ? 30 : 0
  },
  select_repairmanager: {
    width: Size.mobile.width,
    flexDirection: "row",
    gap: 10
    // ...getRTLStyle()
  },
  repair: {
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: Colors.dark.back_strong_gray,
    borderRadius: 8
  }
});
