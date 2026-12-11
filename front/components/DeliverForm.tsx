import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import Icon from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import AddDeliver from "./AddDeliver";
import Button from "./Buttom";
import Label from "./Label";

import { statusReader } from "@/ui/statusReader";
import Line from "./Line";

type Props = {
  idr: string;
  status: string;
  accept: string | undefined;
};

const DeliverForm = ({ idr, status, accept }: Props) => {
  const dispathc = useDispatch();
  const renderAnimation = () => {
    const animationSource = require("@/assets/animations/check.json");
    if (Platform.OS === "web") {
      const { Player } = require("@lottiefiles/react-lottie-player");
      return (
        <Player
          autoplay
          loop
          src={animationSource}
          style={{ width: 100, height: 100 }}
        />
      );
    }

    const LottieView = require("lottie-react-native").default;
    return (
      <LottieView
        source={animationSource}
        autoPlay
        loop
        style={{ width: 100, height: 100 }}
      />
    );
  };
  const deliveryFormHandler = () => {
    dispathc(
      setSelectBox({
        content: <AddDeliver idr={idr} />,
        descript:
          "لطفا هر آیتم را بررسی و در صورت عدم تایید  آن را غیر فعال کنید",
        title: "فرم خروج ماشین از تعمیرگاه"
      })
    );
    router.push("/selectbox");
  };

  return (
    <View>
      {status === "delivering" ? (
        <>
          <Label lable={TextContain.delivery_driver} type="subheader" />
          <View style={styles.row}>
            <View style={{ width: 32 }}>
              <Icon name="1" size={32} color={Colors.dark.sub_title} />
            </View>
            <Label
              lable={TextContain.delivery_driver_item1}
              type="subheader"
              stl={{ color: Colors.dark.font_org, paddingLeft: 20 }}
            />
          </View>
          <View style={styles.row}>
            <View style={{ width: 32 }}>
              <Icon name="2" size={32} color={Colors.dark.sub_title} />
            </View>

            <Label
              lable={TextContain.delivery_driver_item2}
              type="subheader"
              stl={{ color: Colors.dark.font_org, paddingLeft: 20 }}
            />
          </View>
          <View style={styles.row}>
            <View style={{ width: 32 }}>
              <Icon name="3" size={32} color={Colors.dark.sub_title} />
            </View>
            <Label
              lable={TextContain.delivery_driver_item3}
              type="subheader"
              stl={{ color: Colors.dark.font_org, paddingLeft: 20 }}
            />
          </View>
          <Line />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 20
            }}
          >
            <Label
              lable="می پذیرم ماشین طبق فرم پذیرش می باشد"
              type="subheader"
              stl={{ color: Colors.dark.sub_title, fontSize: 12 }}
            />

            <Label
              lable={statusReader(accept || "")}
              type="caption"
              stl={{ color: Colors.dark.sub_title, fontSize: 16 }}
            />
          </View>
          <Line />
          <View>
            <Button onPress={deliveryFormHandler} title="فرم موارد تعمیر" />
          </View>
        </>
      ) : status === "delivered" ? (
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          {renderAnimation()}
          <Label lable={`ماشین را تحویل گرفته اید`} type="subheader" />
        </View>
      ) : (
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Label
            lable={`شما هنوز در مرحله تحویل قرار نگرفته اید`}
            type="subheader"
          />
        </View>
      )}
    </View>
  );
};

export default DeliverForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10
  },
  row: {
    paddingHorizontal: 20,
    flexDirection: "row"
  }
});
