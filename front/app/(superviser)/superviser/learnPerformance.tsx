import AddCircle from "@/components/AddCircle";
import AddPerformanchLearningA from "@/components/AddPerformanchLearningA";
import Confirm from "@/components/Confirm";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import LearnPerfomanceItem from "@/components/LearnPerfomanceItem";
import Loader from "@/components/Loader";
import SearchPanel from "@/components/Search";
import { Size } from "@/constants/Size";
import { LCSOLVEProblem } from "@/interface/common.i";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useAddPerLearningAdminMutation } from "@/services/adminApi";
import { useLcsolveQuery } from "@/services/commonApi";

import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const LearnPerformance = (props: Props) => {
  const { data, isLoading, refetch } = useLcsolveQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const dispathc = useDispatch();
  const [dataFilter, setDataFilter] = useState<LCSOLVEProblem[]>([]);
  const [addPerLearningAdmin] = useAddPerLearningAdminMutation({
    fixedCacheKey: "addPerLearningAdmin"
  });
  const editHandler = (item: LCSOLVEProblem) => {
    dispathc(
      setFormt({
        content: <AddPerformanchLearningA updateItem={item} />,
        descript: "",
        title: "ویرایش آموزش عملکرد"
      })
    );
    router.push("/form");
  };
  const onPresssHandler = () => {
    dispathc(
      setFormt({
        content: <AddPerformanchLearningA />,
        descript: "",
        title: "افزودن آموزش عملکرد"
      })
    );
    router.push("/form");
  };

  const serach = (text: string) => {
    if (data && text.length > 0) {
      setDataFilter(data.filter((item) => item.typeproblem.includes(text)));
    } else {
      setDataFilter([]);
    }
  };
  const confirmHandler = (id: string) => {
    dispathc(
      setSelectBox({
        title: "حذف آیتم",
        content: (
          <Confirm
            icon={require("@/assets/images/delete.png")}
            ConfirmHandler={() => confirm(id)}
            description="آیا مطمئن هستید که می‌خواهید این مورد را حذف کنید؟ این عمل قابل بازگشت نیست."
          />
        ),
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const confirm = (id: string) => {
    const data = {
      _id: id,
      action: "delete"
    };
    addPerLearningAdmin(data);
    refetch();
    router.dismiss();
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="آموزش عملکرد" type="subheader" />
          <Image
            source={require("@/assets/images/per.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View style={{ width: Size.mobile.width, flex: 1 }}>
        <SearchPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={serach}
        />

        {isLoading ? <Loader /> : null}
        <FlatList
          data={dataFilter.length > 0 ? dataFilter : data}
          keyExtractor={(item) => item._id.toString()}
          contentContainerStyle={{ paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPress={() => editHandler(item)}
              onLongPress={() => confirmHandler(item._id)}
            >
              <LearnPerfomanceItem items={item} />
            </TouchableOpacity>
          )}
        />
      </View>
      <AddCircle presssHandler={onPresssHandler} />
    </View>
  );
};

export default LearnPerformance;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    alignItems: "center"
  },
  image: {
    width: 32,
    height: 32
  },
  row: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  }
});
