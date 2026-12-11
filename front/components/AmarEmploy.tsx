import { useGetAmarTasksQuery } from "@/services/commonApi";
import { getShadowStyle } from "@/ui/shadow";
import React from "react";
import { StyleSheet, View } from "react-native";
import GroupBox from "./GroupBox";
import Loader from "./Loader";

type Props = {
  id: string;
};

const AmarEmply = ({ id }: Props) => {
  const { data, error, isSuccess, isFetching, isLoading } =
    useGetAmarTasksQuery(
      {
        userId: id
      },
      { pollingInterval: 5000 }
    );

  return (
    <View style={styles.container}>
      {isLoading ? <Loader /> : null}
      {data ? (
        <>
          <GroupBox
            risghtIcon={require("@/assets/images/task.png")}
            style={{
              width: "100%",
              backgroundColor: data.todayTasks > 0 ? "#FFE9E9" : "transparent",
              borderRadius: 18
            }}
            lable="وظایف امروز"
            labelleft={data.todayTasks.toString()}
          />
          <GroupBox
            style={{
              width: "100%",
              backgroundColor:
                data.routineTasks > 0 ? "#FEE9FF" : "transparent",
              borderRadius: 18
            }}
            risghtIcon={require("@/assets/images/daily.png")}
            lable="وظایف روزانه"
            labelleft={data.routineTasks.toString()}
          />
          <GroupBox
            style={{
              width: "100%",
              backgroundColor:
                data.callenderTasks > 0 ? "#EBE9FF" : "transparent",
              borderRadius: 18
            }}
            risghtIcon={require("@/assets/images/calendertask.png")}
            lable="وظایف آینده"
            labelleft={data.callenderTasks.toString()}
          />
          <GroupBox
            style={{
              width: "100%",
              backgroundColor:
                data.consideringTasks > 0 ? "#FFFCE9" : "transparent",
              borderRadius: 18
            }}
            risghtIcon={require("@/assets/images/fullowup.png")}
            lable="وظایف درحال پیگیری"
            labelleft={data.consideringTasks.toString()}
          />
          <GroupBox
            style={{
              width: "100%",
              backgroundColor: data.doneTasks > 0 ? "#EDFFE9" : "transparent",
              borderRadius: 18
            }}
            risghtIcon={require("@/assets/images/closed.png")}
            lable="وظایف انجام شده"
            labelleft={data.doneTasks.toString()}
          />
          <GroupBox
            style={{
              width: "100%",
              backgroundColor:
                data.overdueTasks > 0 ? "#FFE9E9" : "transparent",
              borderRadius: 18
            }}
            risghtIcon={require("@/assets/images/donotdonetask.png")}
            lable="وظایف انجام نداده"
            labelleft={data.overdueTasks.toString()}
          />
        </>
      ) : null}
    </View>
  );
};

export default AmarEmply;

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    gap: 3,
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
