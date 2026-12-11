import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Switch, View } from "react-native";
import Label from "./Label";
import Pelack from "./Pelack";

import Colors from "@/constants/Colors";
import { IModifyMachine } from "@/interface/diver.interface";
import { IResiveMachine } from "@/interface/machine";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import {
  ISelectMachineUser,
  setSelectUserMachine
} from "@/redux/slices/select_machine_user";
import { RootState } from "@/redux/store";
import { useModifyMachineMutation } from "@/services/driverApi";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Buttom";
import GetUsernameBySearch from "./GetUsernameBySearch";
import SelectMachin from "./SelectMachin";

type Props = {
  data: IResiveMachine | undefined;
};

const ModifyProfile = ({ data }: Props) => {
  const [owner, setOwner] = useState(data?.owner);
  const [loader, setLoader] = useState(false);
  const dataUpdate: IModifyMachine = {
    _id: data?._id || ""
  };
  const [fleetmangaerUsername, setFleetmangaerUsername] =
    useState<IResponsSearchUID>({
      _id: data?.fleetmanager?._id || "",
      workshop: data?.fleetmanager?.workshop || ""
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
    dataUpdate.owner = data?.owner === owner ? undefined : owner;
  };
  const [modifyMachine, { error, isSuccess, reset }] = useModifyMachineMutation(
    {
      fixedCacheKey: "modify-profile"
    }
  );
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
    const compair = `${data?.machineID.type}/${data?.machineID.typeMachein}  مدل ${data?.machineID.model}`;
    if (compair !== typeCar.name) dataUpdate.machineID = typeCar.id;
    if (
      data?.fleetmanager?._id !== fleetmangaerUsername._id &&
      fleetmangaerUsername._id.length > 0
    )
      dataUpdate.fleetmanager = fleetmangaerUsername._id;
    data?.pelack.map((item, index) => {
      if (item !== pelack[index]) dataUpdate.pelack = pelack;
    });

    setLoader(() => true);
    modifyMachine(dataUpdate);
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
      reset();
      router.back();
    }
  }, [error, isSuccess]);
  useEffect(() => {
    dispatch(
      setSelectUserMachine({
        name: `${data?.machineID.type}/${data?.machineID.typeMachein}  مدل ${data?.machineID.model}`,
        id: "xxx",
        image: data?.machineID.image || ""
      })
    );
  }, []);
  return (
    <View style={styles.container}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
      >
        <View style={{ paddingVertical: 10, gap: 15, marginBottom: 30 }}>
          <Animated.View
            style={styles.switch_form}
            entering={FadeInUp.duration(200).easing(Easing.ease)}
          >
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
          </Animated.View>
          {!owner && (
            <Animated.View
              style={{ top: -3 }}
              entering={FadeInUp.duration(300).easing(Easing.ease)}
            >
              <GetUsernameBySearch
                workshop={fleetmangaerUsername.workshop || ""}
                search_title="جستجوی نهاد وابسطه"
                setUsernameRepair={setFleetmangaerUsername}
                search_desc="نام نهاد را وارد کنید"
                type="fleet"
              />
            </Animated.View>
          )}
          <Animated.View entering={FadeInUp.duration(500).easing(Easing.ease)}>
            <SelectMachin typeCar={typeCar} />
            <Pelack setPelack={setPelack} pelak={data?.pelack} />
          </Animated.View>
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

export default ModifyProfile;

const styles = StyleSheet.create({
  container: {
    width: "100%",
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
  }
});
