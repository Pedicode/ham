import { useGetAmarTasksQuery } from "@/services/commonApi";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import Avatar from "./Avatar";
import GroupBox from "./GroupBox";
import Loader from "./Loader";

type Props = {
  index: number;
  item: any;
  style?: StyleProp<ViewStyle>;
};

const EmplyeCard = ({ index, item, style }: Props) => {
  const { data, error, isSuccess, isFetching, isLoading } =
    useGetAmarTasksQuery(
      {
        userId: item.uid._id
      },
      { skip: !item?.uid?._id, pollingInterval: 5000 }
    );
  return (
    <View style={[styles.container, style]}>
      <Avatar
        index={index}
        item={{
          imageprofile: item.imageprofile,
          name: item.name
        }}
        titile={item.semat}
        styleLabels={{
          justifyContent: "center",
          alignItems: "center"
        }}
        numberOfLines={1}
        styleText={{
          justifyContent: "center",
          alignItems: "center"
        }}
      />
      {isLoading ? <Loader /> : null}
      {data ? (
        <>
          <GroupBox
            risghtIcon={require("@/assets/images/task.png")}
            style={{ width: "100%" }}
            lable="وظایف امروز"
            labelleft={data.todayTasks.toString()}
          />
          <GroupBox
            style={{ width: "100%" }}
            risghtIcon={require("@/assets/images/daily.png")}
            lable="وظایف روزانه"
            labelleft={data.routineTasks.toString()}
          />
          <GroupBox
            style={{ width: "100%" }}
            risghtIcon={require("@/assets/images/calendertask.png")}
            lable="وظایف آینده"
            labelleft={data.callenderTasks.toString()}
          />
          <GroupBox
            style={{ width: "100%" }}
            risghtIcon={require("@/assets/images/fullowup.png")}
            lable="وظایف درحال پیگیری"
            labelleft={data.consideringTasks.toString()}
          />
          <GroupBox
            style={{ width: "100%" }}
            risghtIcon={require("@/assets/images/closed.png")}
            lable="وظایف انجام شده"
            labelleft={data.doneTasks.toString()}
          />
          <GroupBox
            style={{ width: "100%" }}
            risghtIcon={require("@/assets/images/donotdonetask.png")}
            lable="وظایف انجام نداده"
            labelleft={data.overdueTasks.toString()}
          />
        </>
      ) : null}
    </View>
  );
};

export default EmplyeCard;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#fff",
    outlineWidth: 4,
    outlineColor: "#d4d4d4ff",
    outlineStyle: "solid",

    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 17,
    ...getShadowStyle()
  }
});
