import Button from "@/components/Buttom";
import PersianDatePicker from "@/components/DataPicker";
import HeaderBack from "@/components/HeaderBack";
import Input from "@/components/Input";
import ItemAddRequest from "@/components/ItemAddRequest";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import Pelack from "@/components/Pelack";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import {
  Activiation,
  IReapirItemRequest,
  TypeUser
} from "@/interface/repair_item.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { RootState } from "@/redux/store";
import {
  useGetReapirItemQuery,
  useRegisterRequestRepairMutation
} from "@/services/repairItemApi";
import { Search } from "@/services/search.class";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Image, Platform, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
type Props = {};

const InPersonAdmission = (props: Props) => {
  const [idMachin, setIdMachin] = useState("");
  const [disable, setDisable] = useState(false);
  const profile = useSelector((state: RootState) => state.profile);
  const [dataForm, setDataForm] = useState<IReapirItemRequest>({
    items: []
  });
  const [
    registerRequestRepair,
    { isError, isLoading, isSuccess, reset, error }
  ] = useRegisterRequestRepairMutation({
    fixedCacheKey: "repair-add"
  });
  const [pelack, setPelack] = useState<Array<string>>([]);
  const [kilometer, setKilometer] = useState(0);
  const [addGranted, setAddGranted] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const { data } = useGetReapirItemQuery();
  const search = new Search();
  const [showLoading, setShowLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    pelack.join("").length === 8
      ? setShowLoading(() => true)
      : setShowLoading(() => false);
  }, [pelack]);
  const checkPermisstion = () => {
    search
      .pelachCheck(pelack.join(""))
      .then((res) => {
        if (res.permission == "empty") {
          dispatch(
            setNotification({
              isOpen: true,
              buttonTitle: "",
              color: Colors.dark.error_icon,
              description: "همچین پلاکی ثبت نشده است",
              icon: "file-image",
              title: "پلاک"
            })
          );
          setIdMachin(() => "");
          setShowLoading(() => false);
          setPelack(() => []);
          setAddGranted(() => false);
        } else if (res.permission === "granted") {
          setIdMachin(() => res._id);
          setShowLoading(() => false);
          setAddGranted(() => true);
        }
      })
      .catch((err) => {
        dispatch(
          setNotification({
            isOpen: true,
            buttonTitle: "",
            color: Colors.dark.error_icon,
            description: displayError(err).message,

            icon: "file-image",
            title: "پلاک"
          })
        );
        setShowLoading(() => false);
        setAddGranted(() => false);
      });
  };
  useEffect(() => {
    showLoading && checkPermisstion();
  }, [showLoading]);

  const onSubmit = () => {
    const sendData: any = {
      machineID: idMachin,
      requestRepairList: dataForm.items,
      dateAction: { sendToRepairAt: selectedDate }
    };

    sendData.repairManagerId = profile._id;
    registerRequestRepair(sendData).unwrap();
  };

  useEffect(() => {
    if (isSuccess) {
      reset(), router.back();
    }
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="پذیرش حضوری" type="subheader" />
          <Image
            source={require("@/assets/images/archive_save.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View style={styles.wrap}>
        <Pelack setPelack={setPelack} />

        {addGranted ? (
          <>
            <Label lable="تاریخ پذیرش" type="caption" />
            <PersianDatePicker
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
            <View style={styles.kilometer}>
              <Label lable="کیلومتر" type="caption" />
              <Input
                value={kilometer}
                valueState={setKilometer}
                placeHolder={"کیلومتر"}
                iconName={"gauge"}
                autoFocus={true}
                keyboardType="decimal-pad"
                autoCapitalize={"none"}
                errorType={"none"}
                maxLength={30}
                error_message={TextContain.error.empty}
              />
            </View>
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
                height: Platform.OS === "web" ? 250 : Size.mobile.height / 1.7,
                borderTopColor: Colors.dark.button_border,
                borderTopWidth: 2
              }}
            >
              <Label lable="لیست خدمات" type="subheader" />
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
          </>
        ) : null}
        {showLoading ? <Loader /> : null}
      </View>
      {addGranted ? (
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
      ) : null}
    </View>
  );
};

export default InPersonAdmission;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  switch_form: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  wrap: {
    flex: 2,
    paddingHorizontal: 10,
    width: "100%",
    gap: 10
  },
  image: {
    width: 16,
    height: 16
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
