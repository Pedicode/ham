// DraweHeder.tsx
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Share,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import Cruell from "@/assets/images/SVG/Cruell";
import Colors from "@/constants/Colors";
import ChangePassword from "./ChangePassword";
import EditUser from "./EditUser";
import Label from "./Label";
import MenuDrawer from "./MenuDrawer";

import { useAutoSigninHandler } from "@/hooks/useChangeUser";
import { useSignoutHandler } from "@/hooks/useSignout";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import { useGetAllAccoundsQuery } from "@/services/commonApi";
import { getRole } from "@/ui/role";
import { getRTLStyle } from "@/ui/rtl";
import Avatar from "./Avatar";
import GroupBox from "./GroupBox";
import Line from "./Line";

const DraweHeder: React.FC = () => {
  const profile = useSelector((state: RootState) => state.profile);
  const dispatch = useDispatch();

  // mutation خروج

  const { data, refetch } = useGetAllAccoundsQuery();
  const [isSharing, setIsSharing] = useState(false);

  const { handleSignout, isLoading } = useSignoutHandler();
  const { autoHandleSignin } = useAutoSigninHandler();
  // handler خروج
  const logout = () => {
    handleSignout();
  };
  useEffect(() => {
    refetch();
  }, [isSharing]);
  const editUser = () => {
    dispatch(
      setSelectBox({
        content: <EditUser />,
        title: "ویرایش پروفایل",
        descript: "لطفا اطلاعات خود را ویرایش کنید"
      })
    );
    router.push("/selectbox");
  };

  const changePassword = () => {
    dispatch(
      setSelectBox({
        content: <ChangePassword />,
        title: "تغییر رمز عبور",
        descript: "لطفا رمز عبور قبلی را وارد کنید"
      })
    );
    router.push("/selectbox");
  };

  const shareText = async () => {
    if (isSharing) return;
    try {
      setIsSharing(true);
      const message = `شناسه اشتراک کاربر ${
        profile.workshop || profile.name
      }: ${profile.uid.username.toUpperCase()}`;
      await Share.share({ message });
    } catch (error) {
      console.warn("خطا در اشتراک‌گذاری:", error);
    } finally {
      setIsSharing(false);
    }
  };

  const acoundhander = (id: string) => {
    autoHandleSignin(id);
  };
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#FFD883", Colors.dark.header]}
        start={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <Cruell
          image={profile?.imageprofile || profile.logo}
          color="white"
          style={{ right: 50, bottom: -9 }}
        />
      </LinearGradient>

      <View style={styles.text_header}>
        <Label
          lable={profile?.uid.username.toUpperCase()}
          type="header"
          stl={{ color: Colors.dark.back_blue }}
        />
        <Label
          lable={profile.workshop || profile.name}
          type="button"
          stl={{
            flex: 1,
            color: Colors.dark.back_blue,
            top: -10,
            textAlign: "center"
          }}
        />
      </View>
      {data && data.length ? (
        <View style={{ width: "100%" }}>
          <GroupBox lable="سایر حساب ها" style={{ top: 20, ...getRTLStyle() }}>
            {data.map((item, index) => {
              return (
                <TouchableOpacity
                  onPress={() => acoundhander(item._id)}
                  key={item._id}
                  style={{ top: -10 }}
                >
                  <Avatar
                    cordinate={40}
                    index={index}
                    item={{
                      imageprofile: "",
                      name: getRole(item.role) || ""
                    }}
                    style={{ lineHeight: 10 }}
                    styleContainer={{ margin: 2 }}
                    titile={item.username}
                    type="row"
                  />
                </TouchableOpacity>
              );
            })}
          </GroupBox>
        </View>
      ) : null}
      <Line />
      {profile.uid ? (
        <View style={{ width: "100%" }}>
          {profile?.uid?.role !== "adminhydrofix" && (
            <MenuDrawer
              label="ویرایش پروفایل"
              icon="account-edit"
              pressHandler={editUser}
            />
          )}

          <MenuDrawer
            label="تغییر رمز عبور"
            icon="account-eye-outline"
            pressHandler={changePassword}
          />
          <MenuDrawer
            label="اشتراک شناسه"
            icon="share-variant"
            pressHandler={shareText}
          />

          {/* خروج */}
          <MenuDrawer
            label={isLoading ? "" : "خروج"}
            icon="logout"
            pressHandler={logout}
          />
          {isLoading ? <ActivityIndicator style={{ marginTop: 10 }} /> : null}
        </View>
      ) : null}
    </View>
  );
};

export default DraweHeder;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center" },
  header: {
    height: 100,
    width: "100%",
    justifyContent: "center",
    alignItems: "center"
  },
  text_header: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    top: 30
  }
});
