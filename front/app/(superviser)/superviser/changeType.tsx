import AddCircle from "@/components/AddCircle";
import AddServiceChangeAdmin from "@/components/AddServiceChangeAdmin";
import Confirm from "@/components/Confirm";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import SearchPanel from "@/components/Search";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useAddServicesAdminMutation } from "@/services/adminApi";
import { Search } from "@/services/search.class";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const ChangeType = (props: Props) => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [query, setQuery] = useState(false);
  const [data, setData] = useState<IResponsSearchUID[]>([]);
  const search = new Search();
  const [loading, setLoading] = useState(false);
  const [add, setAdd] = useState(false);
  const [addServicesAdmin, { isLoading, isSuccess, error, reset }] =
    useAddServicesAdminMutation({
      fixedCacheKey: "addServicesAdmin"
    });

  const onPresssUpdateHandler = (item: IResponsSearchUID) => {
    dispatch(
      setFormt({
        content: <AddServiceChangeAdmin setAdd={setAdd} item={item} />,
        descript: "",
        title: "ویرایش سرویس"
      })
    );
    router.push("/form");
  };

  const onPresssHandler = () => {
    dispatch(
      setFormt({
        content: <AddServiceChangeAdmin setAdd={setAdd} />,
        descript: "",
        title: "سرویس تعویض جدید"
      })
    );
    router.push("/form");
  };
  useEffect(() => {
    if (searchQuery) {
      const debounceTimer = setTimeout(() => {
        setLoading(() => true);
        setQuery(() => true);
      }, 1000); // Adjust delay as needed (e.g., 500ms)

      return () => clearTimeout(debounceTimer);
    } else {
      search
        .getSearchWorkshops({
          search: "all",
          type: "listservice"
        })
        .then((res) => {
          setData(() => res);
          Keyboard.dismiss();
          setQuery(() => false);
          setLoading(() => false);
        })
        .catch((err) => {
          setLoading(() => false);
          setQuery(() => false);
        });
    }
  }, [searchQuery]);
  useEffect(() => {
    if (query) {
      search
        .getSearchWorkshops({
          search: searchQuery,
          type: "listservice"
        })
        .then((res) => {
          setData(() => res);
          Keyboard.dismiss();
          setQuery(() => false);
          setLoading(() => false);
        })
        .catch((err) => {
          setLoading(() => false);
          setQuery(() => false);
        });
    }
  }, [query]);
  useEffect(() => {
    if (add) {
      search
        .getSearchWorkshops({
          search: "all",
          type: "listservice"
        })
        .then((res) => {
          setData(() => res);
          Keyboard.dismiss();
          setQuery(() => false);
          setAdd(() => false);
          setLoading(() => false);
        })
        .catch((err) => {
          setLoading(() => false);
          setAdd(() => false);
          setQuery(() => false);
        });
    }
  }, [add]);
  const onSearch = (text: string) => {};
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
    addServicesAdmin(data);
    setAdd(() => true);
    router.dismiss();
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="سرویس تعویض" type="subheader" />
          <Image
            source={require("@/assets/images/oil-change.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <View
        style={{
          width: Size.mobile.width,
          flex: 1
        }}
      >
        <SearchPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={onSearch}
        />
        {loading ? <Loader /> : null}
        <FlashList
          data={data}
          estimatedItemSize={50}
          keyExtractor={(_, index) => `service_${index}`}
          ListEmptyComponent={() => (
            <EmptyList
              title={`سرویسی ثبت نشده است`}
              style={{ width: "100%", height: "100%" }}
            />
          )}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                key={`search_${index}`}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginVertical: 5,
                  gap: 10,
                  ...getRTLStyle()
                }}
                onLongPress={() => confirmHandler(item._id)}
                onPress={() => onPresssUpdateHandler(item)}
              >
                <View style={styles.row}>
                  <Icon
                    name="car-cog"
                    size={22}
                    color={Colors.dark.icon_input}
                  />
                  <Label lable={item.name} type="caption" />
                </View>
                <View style={styles.row}>
                  <Label
                    lable={item.duration}
                    type="caption"
                    stl={{ color: Colors.dark.link }}
                  />
                  <Icon name="gauge" size={22} color={Colors.dark.link} />
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <AddCircle presssHandler={onPresssHandler} />
    </View>
  );
};

export default ChangeType;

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
    alignItems: "center",
    justifyContent: "center"
  }
});
