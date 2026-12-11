import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { getShadowStyle } from "@/ui/shadow";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import Label from "./Label";
import SearchUseranmeForm from "./SearchUseranmeForm";

type Props = {
  search_title: string;
  search_desc: string;
  workshop: string;
  type: "repairmanagent" | "fleet" | "driver" | "listservice";
  setUsernameRepair: React.Dispatch<React.SetStateAction<IResponsSearchUID>>;
  disabled?: boolean;
};

const GetUsernameBySearch = ({
  search_title,
  setUsernameRepair,
  search_desc,
  workshop,
  type,
  disabled = false
}: Props) => {
  const dispatch = useDispatch();

  const searchHandle = () => {
    dispatch(
      setSelectBox({
        content: (
          <SearchUseranmeForm
            setUsernameRepair={setUsernameRepair}
            type={type}
          />
        ),
        descript: search_desc,
        title: search_title
      })
    );
    router.push("/selectbox");
  };
  return (
    <Pressable
      style={styles.container}
      onPress={searchHandle}
      disabled={disabled}
    >
      <Label
        lable={
          workshop
            ? workshop
            : search_title
            ? search_title
            : "جستجوی عنوان/شناسه کارگاه"
        }
        type={workshop ? "caption" : "subheader"}
        style={{ flex: 1 }}
      />
    </Pressable>
  );
};

export default GetUsernameBySearch;

const styles = StyleSheet.create({
  container: {
    height: Size.mobile.input.height,
    borderRadius: 8,
    backgroundColor: Colors.dark.input_back,
    justifyContent: "center",
    ...getShadowStyle(),
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.dark.bordr_or,
    borderStyle: "dashed",
    flexDirection: "row-reverse",
    paddingHorizontal: 10,
    alignItems: "center"
  }
});
