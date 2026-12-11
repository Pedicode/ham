import { Size } from "@/constants/Size";
import { IResponsSearchUID } from "@/interface/search.interface";
import { Search } from "@/services/search.class";
import { getRTLStyle } from "@/ui/rtl";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Keyboard,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Input from "./Input";
import Label from "./Label";

type Props = {
  setUsernameRepair: React.Dispatch<React.SetStateAction<IResponsSearchUID>>;
  type: "repairmanagent" | "fleet" | "driver" | "listservice";
};

const SearchUseranmeForm = ({ setUsernameRepair, type }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [query, setQuery] = useState(false);
  const [data, setData] = useState<IResponsSearchUID[]>([]);
  const [loading, setLoading] = useState(false);
  const search = new Search();
  const selectUid = (item: IResponsSearchUID) => {
    setUsernameRepair(() => item), router.back();
  };
  useEffect(() => {
    if (searchQuery) {
      const debounceTimer = setTimeout(() => {
        setLoading(() => true);
        setQuery(() => true);
      }, 1000); // Adjust delay as needed (e.g., 500ms)

      return () => clearTimeout(debounceTimer);
    } else {
      setLoading(() => false);
    }
  }, [searchQuery]);
  useEffect(() => {
    if (query) {
      search
        .getSearchWorkshops({
          search: searchQuery,
          type: type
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
    search
      .getSearchWorkshops({
        search: "all",
        type: type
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
  }, []);
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 10,
        width: "100%",
        paddingHorizontal: 10
      }}
    >
      <View style={styles.search}>
        <Input
          value={searchQuery}
          valueState={setSearchQuery}
          placeHolder={
            type === "driver"
              ? "شماره همراه/شناسه را وارد کنید"
              : "عنوان/شناسه را وارد کنید"
          }
          iconName={"binoculars"}
          autoFocus={false}
          keyboardType="default"
          autoCapitalize={"none"}
          errorType={"none"}
          maxLength={100}
          style={{ width: "100%" }}
          selectTextOnFocus={false}
          textAlign={"right"}
        />
        {loading && <ActivityIndicator size={"large"} style={styles.loader} />}
      </View>
      {data.length ? (
        <View
          style={{
            width: "100%",

            height: Platform.OS === "web" ? 350 : Size.mobile.height / 3
          }}
        >
          <FlashList
            data={data}
            estimatedItemSize={50}
            keyExtractor={(_, index) => `search_${index}`}
            renderItem={({ item, index }) => {
              return (
                <TouchableOpacity
                  key={`search_${index}`}
                  onPress={() => selectUid(item)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginVertical: 5,
                    gap: 10,
                    ...getRTLStyle()
                  }}
                >
                  {item.imageprofile || item.logo ? (
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 500,
                        backgroundColor: "#fff",
                        justifyContent: "center",
                        alignItems: "center"
                      }}
                    >
                      <Image
                        source={{
                          uri: item.logo ? item.logo : item.imageprofile
                        }}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 500
                        }}
                        resizeMode="contain"
                      />
                    </View>
                  ) : null}
                  <Label
                    lable={item.workshop ? item.workshop : item.name}
                    type="caption"
                  />
                </TouchableOpacity>
              );
            }}
          />
        </View>
      ) : searchQuery && !loading ? (
        <Label lable="داده ای یافت نشد" type="subheader" stl={{ top: -10 }} />
      ) : null}
    </View>
  );
};

export default SearchUseranmeForm;

const styles = StyleSheet.create({
  search: {
    width: "100%",
    top: -10
  },
  loader: {
    position: "absolute",
    left: 10,
    top: 6
  }
});
