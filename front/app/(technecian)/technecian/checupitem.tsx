import AddInitialCheckup from "@/components/AddInitialCheckup";
import HeaderBack from "@/components/HeaderBack";
import InitialConsiderItem from "@/components/InitialConsiderItem";
import ItemMachinens from "@/components/ItemMachinens";
import Label from "@/components/Label";
import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { Considering, IRequest } from "@/interface/technecian";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import { useFinishedCheckupMutation } from "@/services/technecianApi";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const checupitem = (props: Props) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.requestFleet);
  const profile = useSelector((state: RootState) => state.profile);

  const pressHandler = (item?: Considering, idrequestItem?: string) => {
    dispatch(
      setSelectBox({
        content: (
          <AddInitialCheckup
            isAdmin={profile.uid.role === "repairmanager"}
            idrequestItem={idrequestItem}
            idr={items._id}
            itemdata={item}
          />
        ),
        descript: item ? item.description : "",
        title: item ? "ویرایش" : "چکاپ جدید"
      })
    );
    router.push("/selectbox");
  };
  const renderAnimation = () => {
    const animationSource = require("@/assets/animations/check.json");
    if (Platform.OS === "web") {
      const { Player } = require("@lottiefiles/react-lottie-player");
      return (
        <Player
          autoplay
          loop
          src={animationSource}
          style={{
            width: 200,
            height: 200,
            top: -50,
            right: -40,
            position: "absolute"
          }}
          resizeMode="contain"
        />
      );
    } else {
      const LottieView = require("lottie-react-native").default;
      return (
        <LottieView
          source={animationSource}
          autoPlay
          loop
          style={{
            width: 200,
            height: 200,
            top: -50,
            right: -40,
            position: "absolute"
          }}
          resizeMode="contain"
        />
      );
    }
  };
  const [finishedCheckup, { isLoading, isSuccess, reset, isError, error }] =
    useFinishedCheckupMutation({
      fixedCacheKey: "up-key"
    });
  const finishedHandler = () => {
    const dataSend = {
      idrequest: items._id.toString(),
      idItem: items.request.map((item: any) => item._id.toString())
    };

    finishedCheckup(dataSend);
    dispatch(setRefresh({ isRefresh: true, message: "refetch_WaitingAccept" }));
  };
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
    }
  }, [isSuccess]);
  return (
    <LinearGradient
      colors={[Colors.dark.card.color1, Colors.dark.card.color2]}
      style={styles.container}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: 0 }}
    >
      <HeaderBack>
        <TouchableOpacity style={styles.btn} onPress={finishedHandler}>
          <Icon name={"hands"} size={32} color={"#000"} />
          <Label
            lable={"گزارش اتمام بررسی"}
            type="caption"
            stl={{ color: "#000", fontSize: 12, top: -5 }}
          />
          {/* <Label lable={"ثبت نهایی"} type="caption" stl={{ color: "#000" }} /> */}
        </TouchableOpacity>
      </HeaderBack>

      <ItemMachinens
        kilometer={items.machineDetails.kilometers.kilometer.toString()}
        model={`${items.machine.type}-${items.machine.model}-${items.machine.description}`}
        pelak={items.machineDetails.pelack}
        statuse={""}
        type={"own"}
        iamge={items.machine.image}
        avatar={{
          imageprofile: items.repairManagerDetails.logo,
          name: items.repairManagerDetails.workshop
        }}
        style={{
          width: "100%",
          borderRadius: 0,
          justifyContent: "center",
          alignItems: "center",
          top: 5
        }}
        machineStyle={{ backgroundColor: Colors.dark.card.color1 }}
      />
      <View style={{ flexDirection: "row", top: -10, ...getRTLStyle() }}>
        {renderAnimation()}
        <View style={{ right: 100, width: "75%" }}>
          <Label
            lable="چکاپ اولیه"
            type="caption"
            stl={{ color: "#000", fontSize: 20, paddingHorizontal: 20 }}
          />
          <Label
            lable={TextContain.checkup}
            type="subheader"
            stl={{ color: "#000", paddingHorizontal: 20 }}
          />
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ gap: 5, paddingHorizontal: 10 }}
      >
        {items.request.map((item: IRequest, index: number) => {
          return (
            <InitialConsiderItem
              itemData={item}
              key={`request_item_${item._id.toString()}`}
              color={[Colors.dark.card.color2, Colors.dark.card.color1]}
              index={index + 1}
              pressHandler={pressHandler}
            />
          );
        })}
      </ScrollView>
    </LinearGradient>
  );
};

export default checupitem;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1
  },
  btn: {
    justifyContent: "center",
    alignItems: "center"
  }
});
