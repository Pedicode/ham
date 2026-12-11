import Colors from "@/constants/Colors";
import { Activiation } from "@/interface/repair_item.interface";
import { RepairItem } from "@/interface/request.interface";
import { statusReader } from "@/ui/statusReader";
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { SlideInRight } from "react-native-reanimated";
import Avatar from "./Avatar";
import Label from "./Label";

type Props = {
  item: RepairItem;
  index: number;
};

const RequestItemAction = ({ item, index }: Props) => {
  return (
    <Animated.View
      entering={SlideInRight.delay(index * 200)}
      style={styles.container}
    >
      <View style={styles.wrap}>
        <View style={{ width: "70%" }}>
          <Label lable={item.name} type="caption" stl={{ fontSize: 16 }} />

          <Label
            lable={item.description ? item.description : "توضیحی ثبت نشده است"}
            type="subheader"
            stl={{ width: "90%" }}
          />
        </View>
        <View>
          <Label
            lable={` از طرف: ${statusReader(item.userRequest)}`}
            type="subheader"
          />

          <Label lable="وضعیت:" type="subheader" stl={{ fontSize: 12 }} />
          <Label
            lable={statusReader(item.status)}
            type="subheader"
            stl={{
              color:
                item.status === "active"
                  ? Colors.dark.active
                  : item.status === "disactive"
                  ? Colors.dark.error
                  : Colors.dark.unknow,
              fontSize: 11
            }}
          />
        </View>
      </View>

      <View style={{ flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
        {item.uidTechnicianDetails
          ? item.uidTechnicianDetails.map((item, index) => {
              return (
                <Avatar
                  key={`tec_${index}`}
                  index={index}
                  item={{ imageprofile: item.imageprofile, name: item.name }}
                  titile={item.filed}
                  cordinate={40}
                  type="row"
                  styleText={{ alignItems: "flex-start" }}
                />
              );
            })
          : null}
      </View>

      {item?.statusReapirmanager ? (
        <View
          style={{
            width: "100%",
            justifyContent: "space-between",
            flexDirection: "row"
          }}
        >
          <Label
            lable={statusReader(item.statusReapirmanager)}
            type="caption"
            stl={{
              fontSize: 13,
              color:
                item.statusReapirmanager ===
                Activiation.FINISHED_INITIAL_CONSIDERING
                  ? "green"
                  : "orang"
            }}
          />
          {item.statusReapirmanager ===
            Activiation.FINISHED_INITIAL_CONSIDERING && (
            <Label
              lable="مشاهده چکاپ"
              type="caption"
              stl={{ color: Colors.dark.font_org, fontSize: 12 }}
            />
          )}
        </View>
      ) : null}
    </Animated.View>
  );
};

export default RequestItemAction;

const styles = StyleSheet.create({
  container: {
    width: "100%",

    marginVertical: 10
  },
  wrap: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10
  }
});
