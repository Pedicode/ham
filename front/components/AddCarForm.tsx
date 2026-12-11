import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Switch, View } from "react-native";
import Label from "./Label";
import Pelack from "./Pelack";

import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import {
  ISelectMachineUser,
  setSelectUserMachine
} from "@/redux/slices/select_machine_user";
import { RootState } from "@/redux/store";
import { useAddMachineUserMutation } from "@/services/machinApi";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Buttom";
import GetUsernameBySearch from "./GetUsernameBySearch";
import Input from "./Input";
import SelectMachin from "./SelectMachin";

type Props = {};

const AddCarForm = (props: Props) => {
  const [owner, setOwner] = useState(true);
  const [loader, setLoader] = useState(false);
  const [kilometer, setKilometer] = useState(0);
  const [description, setDescription] = useState("");
  const [fleetmangaerUsername, setFleetmangaerUsername] =
    useState<IResponsSearchUID>({
      _id: "",
      workshop: ""
    });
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
  const [addMachineUser, { error, isSuccess }] = useAddMachineUserMutation({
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
    if (!owner && !fleetmangaerUsername) {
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
    const data = {
      machineID: typeCar.id,
      pelack,
      owner,
      fleetmanager: fleetmangaerUsername._id,
      kilometer: +kilometer,
      description
    };
    setLoader(() => true);
    addMachineUser(data);
    dispatch(
      setSelectUserMachine({
        name: "",
        id: "",
        image: ""
      })
    );
  };
  useEffect(() => {
    if (error) {
      setLoader(() => false);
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
      router.back();
    }
  }, [error, isSuccess]);
  return (
    <View style={styles.container}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        style={{ paddingBottom: 30, height: Size.mobile.height / 1.7 }}
      >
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
            <Label lable="ماشین مطلق به خودم می باشد" type="subheader" />
          </View>
          {!owner && (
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
          </View>
        </View>
      </ScrollView>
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
  );
};

export default AddCarForm;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: "space-between",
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
    maxHeight: Size.mobile.height - 100
  }
});
