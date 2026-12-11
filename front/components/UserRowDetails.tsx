// components/DriverCard.tsx
import Colors from "@/constants/Colors";
import { UserState } from "@/interface/user_type.t";
import { getRole } from "@/ui/role";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Label from "./Label";
type Props = {
  name: string;
  username: string;
  mobile: string;
  workshop: string;
  imageprofile: string;
  role: string;
  logo: string;
  state: string;
  createdAt: string;
  isWebMobile: boolean;
  onToggleState?: (enabled: boolean, username: string) => void;
};

const GridUser = ({
  name,
  username,
  mobile,
  imageprofile,
  role,
  logo,
  workshop,
  state,
  isWebMobile,
  createdAt,
  onToggleState
}: Props) => {
  const [enabled, setEnabled] = React.useState(state === "active");

  const toggleSwitch = () => {
    setEnabled(!enabled);
    onToggleState?.(!enabled, username); // Optional callback
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor:
            state === UserState.ACTIVE
              ? "#fff"
              : state === UserState.INACTIVE
              ? "#FFE7E7"
              : state === UserState.PENDING
              ? Colors.dark.peding_user
              : "#fff"
        }
      ]}
    >
      <Image
        source={{ uri: imageprofile ? imageprofile : logo }}
        style={styles.avatar}
      />

      <View
        style={[
          styles.infoGrid,
          {
            flexDirection: isWebMobile ? "column" : "row",
            justifyContent: isWebMobile ? "space-between" : "space-around"
          }
        ]}
      >
        <View
          style={[
            styles.row,
            {
              flexDirection: isWebMobile ? "row" : "column"
            }
          ]}
        >
          <Label lable={"نام"} type="caption" />
          <Label lable={name} type="subheader" stl={{ fontSize: 14 }} />
        </View>
        {workshop ? (
          <View
            style={[
              styles.row,
              {
                flexDirection: isWebMobile ? "row" : "column"
              }
            ]}
          >
            <Label lable={"عنوان سازمان/کارگاه"} type="caption" />
            <Label lable={workshop} type="subheader" stl={{ fontSize: 14 }} />
          </View>
        ) : null}
        <View
          style={[
            styles.row,
            {
              flexDirection: isWebMobile ? "row" : "column"
            }
          ]}
        >
          <Label lable={"نام کاربری"} type="caption" />
          <Label lable={username} type="subheader" stl={{ fontSize: 14 }} />
        </View>
        <View
          style={[
            styles.row,
            {
              flexDirection: isWebMobile ? "row" : "column"
            }
          ]}
        >
          <Label lable={"موبایل"} type="caption" />
          <Label lable={mobile} type="subheader" stl={{ fontSize: 14 }} />
        </View>
        <View
          style={[
            styles.row,
            {
              flexDirection: isWebMobile ? "row" : "column"
            }
          ]}
        >
          <Label lable={"نقش"} type="caption" />
          <Label
            lable={getRole(role)}
            type="subheader"
            stl={{ fontSize: 14 }}
          />
        </View>
        <View
          style={[
            styles.row,
            {
              flexDirection: isWebMobile ? "row" : "column"
            }
          ]}
        >
          <Label lable={"تاریخ ثبت"} type="caption" />
          <Label lable={convertToPersianDateTime(createdAt)} type="subheader" />
        </View>

        <View
          style={[
            styles.row,
            {
              flexDirection: isWebMobile ? "row" : "column"
            }
          ]}
        >
          <Label lable={"وضعیت"} type="caption" />
          <TouchableOpacity onPress={toggleSwitch}>
            <Icon
              name={
                state === UserState.ACTIVE
                  ? "account-check"
                  : state === UserState.INACTIVE
                  ? "account-cancel"
                  : state === UserState.PENDING
                  ? "account-clock-outline"
                  : "account-alert"
              }
              size={43}
              color={enabled ? Colors.dark.link : Colors.dark.error}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    ...getShadowStyle(),
    flexDirection: "row",
    alignItems: "flex-start",
    ...getRTLStyle()
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 50,
    marginRight: 16
  },
  infoGrid: {
    flex: 1
  },
  row: {
    ...getRTLStyle()
  },
  label: {
    fontWeight: "bold",
    width: 90,
    color: "#555"
  },
  value: {
    flex: 1,
    color: "#333"
  },
  switchRow: {
    alignItems: "center",
    marginTop: 10
  }
});

export default GridUser;
