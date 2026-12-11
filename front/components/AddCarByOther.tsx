import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Switch, View } from "react-native";
import Label from "./Label";
import Pelack from "./Pelack";

import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IDriver, IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import {
  ISelectMachineUser,
  setSelectUserMachine
} from "@/redux/slices/select_machine_user";
import { RootState } from "@/redux/store";
import { useAddMachineByOtherMutation } from "@/services/repairItemApi";
import { convertPersianNumbersToEnglish } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Buttom";
import ChoseDriver from "./ChoseDriver";
import GetUsernameBySearch from "./GetUsernameBySearch";
import Input from "./Input";
import SelectMachin from "./SelectMachin";

type Props = {
  codeOrgan?: string;
};

const AddCarByOther = ({ codeOrgan = "" }: Props) => {
  const [owner, setOwner] = useState(codeOrgan ? false : true);
  const [loader, setLoader] = useState(false);
  const [kilometer, setKilometer] = useState(0);
  const [description, setDescription] = useState("");
  const [fleetmangaerUsername, setFleetmangaerUsername] =
    useState<IResponsSearchUID>({
      _id: "",
      workshop: ""
    });
  const [drivers, setDrivers] = useState<IResponsSearchUID[]>([]);

  const typeCar: ISelectMachineUser = useSelector(
    (state: RootState) => state.selectUserMachine
  );

  const [pelack, setPelack] = useState<Array<string>>([]);
  const dispatch = useDispatch();

  const toggleSwitch = () => {
    setOwner((previousState) => !previousState);
    setFleetmangaerUsername(() =>
      owner
        ? fleetmangaerUsername
        : {
            _id: "",
            workshop: ""
          }
    );
  };
  const [addMachineByOther, { error, isSuccess, reset }] =
    useAddMachineByOtherMutation({
      fixedCacheKey: "shared-update-post"
    });
  const onSubmit = () => {
    if (!typeCar.id) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا فیلد را پر کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "نوع ماشین"
        })
      );
      return null;
    }

    if (!kilometer) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا فیلد را پر کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "کیلومتر"
        })
      );
      return null;
    }
    const allNotEmpty = pelack.every((item) => item.trim() !== "");

    if (!allNotEmpty) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا فیلد را پر کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "پلاک"
        })
      );
      return null;
    }
    if (!owner && !fleetmangaerUsername && !codeOrgan) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا فیلد را پر کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "شناسه نهاد / سازمان"
        })
      );
      return null;
    }
    let driverId: IDriver[] = [];
    drivers.forEach((item) => {
      driverId.push({
        uid: item._id
      });
    });
    const data = {
      machineID: typeCar.id,
      pelack,
      owner,
      fleetmanager: fleetmangaerUsername._id
        ? fleetmangaerUsername._id
        : codeOrgan,
      kilometer: +convertPersianNumbersToEnglish(kilometer.toString()),
      description,
      driverId
    };
    setLoader(() => true);
    addMachineByOther(data);
  };
  useEffect(() => {
    if (error) {
      setLoader(() => false);
      reset();
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(error).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: displayError(error).title
        })
      );
    }
    if (isSuccess) {
      setLoader(() => false);
      reset();
      dispatch(
        setSelectUserMachine({
          name: "",
          id: "",
          image: ""
        })
      );
      router.back();
    }
  }, [error, isSuccess]);
  return (
    <ScrollView style={[styles.container]} showsVerticalScrollIndicator={false}>
      <View style={{ paddingVertical: 10, gap: 15, marginBottom: 30 }}>
        <View style={styles.switch_form}>
          <Switch
            trackColor={{
              false: "#767577",
              true: "#0B9883"
            }}
            thumbColor={owner ? "#f5dd4b" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={owner}
          />
          <Label
            lable={
              codeOrgan
                ? "ماشین مطلق به واحد دیگر می باشد"
                : "ماشین مطلق به سازمان می باشد"
            }
            type="caption"
          />
        </View>
        {owner && (
          <View style={{ top: -3 }}>
            <GetUsernameBySearch
              workshop={fleetmangaerUsername.workshop || ""}
              search_title="جستجوی نهاد وابسطه"
              setUsernameRepair={setFleetmangaerUsername}
              search_desc="نام نهاد را وارد کنید"
              type="fleet"
            />
          </View>
        )}
        <SelectMachin typeCar={typeCar} />
        <Pelack setPelack={setPelack} />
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
        <ChoseDriver setDrivers={setDrivers} drivers={drivers} />
        <View style={styles.kilometer}>
          <Label lable="سایر توضیحات" type="caption" />
          <Input
            value={description}
            valueState={setDescription}
            placeHolder={"توصیحات اضافی"}
            iconName={"backburger"}
            autoFocus={false}
            keyboardType="default"
            autoCapitalize={"none"}
            errorType={"none"}
            maxLength={30}
            multiline={true}
            error_message={TextContain.error.empty}
            numberOfLines={3}
          />
          <Animated.View
            style={{ justifyContent: "center", alignItems: "center" }}
            entering={FadeInUp.duration(700).easing(Easing.ease)}
          >
            <Button
              title={"ثبت ماشین"}
              onPress={onSubmit}
              style={{ borderRadius: 13 }}
              loader={loader}
            />
          </Animated.View>
        </View>
      </View>
    </ScrollView>
  );
};

export default AddCarByOther;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    overflow: "hidden"
  },
  switch_form: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  kilometer: {
    gap: 10,
    ...getRTLStyle()
  },
  scrollView: {
    // maxHeight: Size.mobile.height - 100
  }
});
