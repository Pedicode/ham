import Button from "@/components/Buttom";
import GetUsernameBySearch from "@/components/GetUsernameBySearch";
import HeaderBack from "@/components/HeaderBack";
import Input from "@/components/Input";
import ItemAddRequest from "@/components/ItemAddRequest";
import Label from "@/components/Label";
import Pelack from "@/components/Pelack";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import {
  Activiation,
  IReapirItemRequest,
  RepairEnumStatus,
  TypeUser
} from "@/interface/repair_item.interface";
import { IResponsSearchUID } from "@/interface/search.interface";
import { RootState } from "@/redux/store";
import { useGetReapirItemQuery } from "@/services/repairItemApi";
import { getRTLStyle } from "@/ui/rtl";
import React, { useState } from "react";
import { FlatList, Image, Platform, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useSelector } from "react-redux";

type Props = {};

const AddArchive = (props: Props) => {
  const [oran, setOrgan] = useState(true);
  const [disable, setDisable] = useState(false);
  const profile = useSelector((state: RootState) => state.profile);

  const [dataForm, setDataForm] = useState<IReapirItemRequest>({
    items: []
  });
  const [driver, setDriver] = useState<IResponsSearchUID>({
    _id: "",
    workshop: ""
  });
  const [pelack, setPelack] = useState<Array<string>>([]);
  const [kilometer, setKilometer] = useState(0);
  const { data } = useGetReapirItemQuery();

  const onSubmit = () => {
    const sendData: any = {
      pelack: pelack.join(""),
      requestRepairList: dataForm.items,
      kilometer,
      driverId: driver._id,
      uidRequest: profile._id,
      status: [{ status: RepairEnumStatus.ARCHIVE, uidRequest: profile._id }]
    };
    dataForm.usernameReapir &&
      (sendData.repairManagerId = dataForm.usernameReapir);
    // AddRequest(sendData);
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="ثبت پرونده تعمیر" type="subheader" />
          <Image
            source={require("@/assets/images/archive_save.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View style={styles.wrap}>
        <Pelack setPelack={setPelack} />
        <GetUsernameBySearch
          workshop={driver.workshop || ""}
          search_title="جستجوی راننده وابسطه"
          setUsernameRepair={setDriver}
          search_desc="نام/شناسه راننده را وارد کنید"
          type="driver"
        />
        <View style={styles.kilometer}>
          <Label lable="*کیلومتر" type="caption" />
          <Input
            value={kilometer}
            valueState={setKilometer}
            placeHolder={"کیلومتر"}
            iconName={"gauge"}
            autoFocus={false}
            keyboardType="decimal-pad"
            autoCapitalize={"none"}
            errorType={"none"}
            maxLength={30}
            error_message={TextContain.error.empty}
          />
        </View>
        <Label lable="لیست خدمات" type="subheader" />

        <ItemAddRequest
          title="اورهال"
          id="-1"
          setDataForm={setDataForm}
          userRequest={TypeUser.REPAIR}
          status={Activiation.ACTIVE}
          setDisable={setDisable}
        />
        <View
          style={{
            height: Platform.OS === "web" ? 250 : Size.mobile.height / 1.8,
            borderTopColor: Colors.dark.button_border,
            borderTopWidth: 2
          }}
        >
          <FlatList
            data={data}
            keyExtractor={(item) => item._id.toString()}
            contentContainerStyle={{
              paddingBottom: 1
            }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              return (
                <ItemAddRequest
                  title={item.name}
                  id={item._id}
                  setDataForm={setDataForm}
                  userRequest={TypeUser.REPAIR}
                  status={Activiation.ACTIVE}
                  disabled={disable}
                />
              );
            }}
          />
        </View>
      </View>
      <Animated.View
        style={{
          justifyContent: "center",
          alignItems: "center",
          width: "100%"
        }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={"ثبت پرونده"}
          onPress={onSubmit}
          style={{
            width: "100%",
            borderRadius: 13
          }}
          loader={false}
        />
      </Animated.View>
    </View>
  );
};

export default AddArchive;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  switch_form: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  wrap: {
    paddingHorizontal: 10,
    width: "100%",
    gap: 10
  },
  image: {
    width: 32,
    height: 32
  },
  row: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  },
  kilometer: {
    gap: 10,
    ...getRTLStyle()
  }
});
