import { IResponsSearchUID } from "@/interface/search.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import Avatar from "./Avatar";
import Confirm from "./Confirm";
import Label from "./Label";
import SearchUseranmeForm from "./SearchUseranmeForm";

type Props = {
  drivers: IResponsSearchUID[];
  setDrivers: React.Dispatch<React.SetStateAction<IResponsSearchUID[]>>;
};

const ChoseDriver = ({ setDrivers, drivers }: Props) => {
  const dispatch = useDispatch();
  const [driverSelect, setDriverSelect] = useState<IResponsSearchUID>({
    _id: "",
    workshop: ""
  });
  const selectDriver = () => {
    dispatch(
      setSelectBox({
        content: (
          <SearchUseranmeForm
            setUsernameRepair={setDriverSelect}
            type={"driver"}
          />
        ),
        descript: "",
        title: "چستجوی راننده"
      })
    );
    router.push("/selectbox");
  };
  const deleteDriver = () => {
    dispatch(
      setSelectBox({
        title: "حذف راننده",
        content: (
          <Confirm
            ConfirmHandler={confirm}
            description="آيا مطمئن به حذف این آیتم هستید؟"
            icon={require("@/assets/images/delete.png")}
          />
        ),
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const confirm = () => {
    setDrivers((prev) => prev.filter((item) => item._id !== driverSelect._id));
    dispatch(
      setSelectBox({
        title: "",
        content: "",
        descript: ""
      })
    );
    router.back();
  };
  useEffect(() => {
    if (driverSelect._id) {
      setDrivers((prev) => [...prev, driverSelect]);
    }
  }, [driverSelect]);
  return (
    <View style={styles.container}>
      <Label lable="انتخاب راننده" type="caption" />
      <View style={styles.wrap}>
        <TouchableOpacity onPress={selectDriver}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={require("@/assets/images/add_driver.png")}
              style={{ width: 50, height: 50 }}
            />
            <Label lable="راننده جدید" type="caption" stl={{ fontSize: 10 }} />
          </View>
        </TouchableOpacity>

        {drivers.map((item, index) => {
          return (
            <TouchableOpacity key={`driver_${index}`} onPress={deleteDriver}>
              <Avatar
                index={index}
                cordinate={50}
                style={{ top: -5 }}
                type="column"
                item={{
                  imageprofile: item.imageprofile || "",
                  name: item.name || "",
                  _id: item._id
                }}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default ChoseDriver;

const styles = StyleSheet.create({
  container: {
    ...getRTLStyle()
  },
  wrap: {
    flexDirection: "row",
    gap: 10,
    flexGrow: 1,
    flexWrap: "wrap"
  },
  font: {
    color: "#000"
  }
});
