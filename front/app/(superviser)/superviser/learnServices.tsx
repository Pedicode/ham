import AddCircle from "@/components/AddCircle";
import AddServicesLearningAdmin from "@/components/AddServicesLearningAdmin";
import Confirm from "@/components/Confirm";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import SearchPanel from "@/components/Search";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { LCSKeep } from "@/interface/common.i";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useAddServiceLearningAdminMutation } from "@/services/adminApi";
import { useLckeepQuery } from "@/services/commonApi";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const LearnServices = (props: Props) => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [dataQuery, setDataQuery] = useState<LCSKeep[]>([]);
  const [add, setAdd] = useState(false);
  const [addServiceLearningAdmin] = useAddServiceLearningAdminMutation({
    fixedCacheKey: "addServiceLearningAdmin"
  });

  const { data, isLoading, error, refetch } = useLckeepQuery();
  const onSearch = (text: string) => {
    if (text && data)
      setDataQuery(() =>
        data?.filter((item) => item.typeService.includes(text))
      );
    else setDataQuery(() => []);
  };
  const onPresssHandler = () => {
    dispatch(
      setFormt({
        content: <AddServicesLearningAdmin setAdd={setAdd} />,
        title: "آموزش سرویس ها",
        descript: ""
      })
    );
    router.push("/form");
  };
  const editHandler = (item: LCSKeep) => {
    dispatch(
      setFormt({
        content: <AddServicesLearningAdmin setAdd={setAdd} item={item} />,
        title: "آموزش سرویس ها",
        descript: ""
      })
    );
    router.push("/form");
  };
  useEffect(() => {
    if (add) {
      refetch();
    }
  }, [add]);
  const confirmHandler = (id: string) => {
    dispatch(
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
    addServiceLearningAdmin(data);
    refetch();
    router.dismiss();
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="آموزش سرویس ها" type="subheader" />
          <Image
            source={require("@/assets/images/oil.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View style={{ width: Size.mobile.width, flex: 1 }}>
        <SearchPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={onSearch}
        />
        {isLoading ? <Loader /> : null}
        <FlatList
          data={dataQuery.length ? dataQuery : data}
          keyExtractor={(item, index) =>
            item._id ? item._id.toString() : `l_${index}`
          }
          ListEmptyComponent={() => (
            <EmptyList
              title={`بندی ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                onPress={() => editHandler(item)}
                onLongPress={() => confirmHandler(item._id || "")}
              >
                <LinearGradient
                  colors={[Colors.dark.repairin2, Colors.dark.back_blue]}
                  end={{ x: 0, y: 0 }}
                  start={{ x: 1, y: 0 }}
                  style={styles.item}
                >
                  <Label
                    lable={item.typeService}
                    type="caption"
                    stl={{ color: "#A1F4F7" }}
                  />
                  <View style={{ paddingHorizontal: 10, gap: 10 }}>
                    {item.howDoneService.map((item, index) => {
                      return (
                        <Label
                          key={`row_${index}`}
                          lable={`${index + 1}) ${item}`}
                          type="subheader"
                          stl={{ fontSize: 16, color: "#fff" }}
                        />
                      );
                    })}
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      <AddCircle presssHandler={onPresssHandler} />
    </View>
  );
};

export default LearnServices;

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
  },
  item: {
    width: "100%",
    marginVertical: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 18,
    ...getRTLStyle(),
    ...getShadowStyle()
  }
});
