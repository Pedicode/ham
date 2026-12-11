import Label from "@/components/Label";
import DropdownMenu from "@/components/Menu";
import AnimatedFlatList from "@/components/ProfessionalFlatList";
import SearchPanel from "@/components/Search";
import GridUser from "@/components/UserRowDetails";
import Colors from "@/constants/Colors";
import { IFildeContact } from "@/interface/chat.i";
import { useStatuseUserMutation } from "@/services/adminApi";
import { useGetContactsQuery } from "@/services/chatApi";
import { getRTLStyle } from "@/ui/rtl";
import React, { useState } from "react";
import { Platform, StyleSheet, useWindowDimensions, View } from "react-native";
type Props = {};
export interface IListMenu {
  title: string;
  onPress: () => void;
  icon: any;
}

const Customers = (props: Props) => {
  const { data, refetch, isLoading, isSuccess, isFetching } =
    useGetContactsQuery();
  const { width } = useWindowDimensions();
  const [statuseUser] = useStatuseUserMutation({ fixedCacheKey: "statusUser" });
  const isWeb = Platform.OS === "web";
  const isWebMobile = isWeb && width < 700;
  const [searchQuery, setSearchQuery] = useState("");
  const [searchData, setSearchData] = useState<IFildeContact[]>([]);
  const serachHandler = () => {
    if (searchQuery && data) {
      setSearchData(() =>
        data?.filter(
          (item) =>
            (item.name && item.name.includes(searchQuery)) ||
            (item.mobile && item.mobile.includes(searchQuery)) ||
            (item.username && item.username.includes(searchQuery)) ||
            (item.workshop && item.workshop.includes(searchQuery))
        )
      );
    } else {
      setSearchData(() => []);
    }
  };
  const statusFilter: IListMenu[] = [
    {
      title: "همه",
      onPress: () => {
        setSearchData(() => []);
      },
      icon: "user"
    },
    {
      title: "درخواست تایید",
      onPress: () => {
        data &&
          setSearchData(() => data.filter((item) => item.state === "pending"));
      },
      icon: "user-clock"
    },
    {
      title: "فعال",
      onPress: () => {
        data &&
          setSearchData(() => data.filter((item) => item.state === "active"));
      },
      icon: "user-plus"
    },
    {
      title: "غیرفعال",
      onPress: () => {
        data &&
          setSearchData(() =>
            data.filter((item) => item.state === "disactive")
          );
      },
      icon: "user-check"
    }
  ];
  const userFilter: IListMenu[] = [
    {
      title: "همه",
      onPress: () => {
        setSearchData(() => []);
      },
      icon: "users-gear"
    },
    {
      title: "نهاد",
      onPress: () => {
        data &&
          setSearchData(() =>
            data.filter((item) => item.role === "fleetmanager")
          );
      },
      icon: "school-flag"
    },
    {
      title: "راننده",
      onPress: () => {
        data &&
          setSearchData(() => data.filter((item) => item.role === "driver"));
      },
      icon: "life-ring"
    },
    {
      title: "تعمیرگاه",
      onPress: () => {
        data &&
          setSearchData(() =>
            data.filter((item) => item.role === "repairmanager")
          );
      },
      icon: "screwdriver-wrench"
    },

    {
      title: "تکنسین",
      onPress: () => {
        data &&
          setSearchData(() =>
            data.filter((item) => item.role === "technecian")
          );
      },
      icon: "user-gear"
    }
  ];
  return (
    <View style={{ flex: 1, paddingHorizontal: 20 }}>
      <View
        style={{
          width: "100%",
          flexDirection: "row",
          backgroundColor: Colors.dark.background,
          alignItems: "center",
          overflow: "visible",
          justifyContent: "space-between",
          gap: 10,
          position: "absolute",
          zIndex: 10,
          right: 20,
          top: 30,
          ...getRTLStyle()
        }}
      >
        <SearchPanel
          styleView={{ width: width * 0.5 }}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={serachHandler}
        />
        <View style={{ flexDirection: "row", gap: 10, ...getRTLStyle() }}>
          <DropdownMenu icon="user" listItem={statusFilter} />
          <DropdownMenu icon="users-gear" listItem={userFilter} />
        </View>
        <Label
          lable={`نتیجه ${searchData.length || data?.length} مورد`}
          type="subheader"
          stl={{ position: "absolute", left: 40 }}
        />
      </View>

      <AnimatedFlatList
        data={
          searchData.length
            ? searchData
            : data
                ?.slice()
                .sort(
                  (a, b) =>
                    new Date(b.createdAt || "").getTime() -
                    new Date(a.createdAt || "").getTime()
                )
        }
        isLoading={isLoading}
        isFetching={isFetching}
        refetch={refetch}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <GridUser
            name={item.name}
            isWebMobile={isWebMobile}
            workshop={item.workshop || ""}
            username={item.username || ""}
            mobile={item.mobile || ""}
            logo={item.logo || ""}
            imageprofile={item.imageprofile || ""}
            role={item.role || ""}
            state={item.state || ""}
            createdAt={item.createdAt || ""}
            onToggleState={(newState) =>
              statuseUser({ username: item.username })
            }
          />
        )}
        emptyText="هیچ مخاطبی یافت نشد."
      />
    </View>
  );
};

export default Customers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20
  }
});
