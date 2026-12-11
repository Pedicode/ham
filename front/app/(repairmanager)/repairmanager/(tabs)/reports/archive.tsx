import ArchiveItem from "@/components/ArchiveItem";
import EmptyList from "@/components/EmptyList";
import HeaderBack from "@/components/HeaderBack";
import Line from "@/components/Line";
import Loader from "@/components/Loader";
import Pelack from "@/components/Pelack";
import Colors from "@/constants/Colors";
import { RepairRequestData } from "@/interface/fleet.interface";
import { useGetArchiveQuery } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import { FlashList } from "@shopify/flash-list";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {
  forign?: boolean;
};

const Archive = ({ forign = false }: Props) => {
  const [searchQuery, setSearchQuery] = useState<RepairRequestData[]>([]);
  const [pelack, setPelack] = useState<Array<string>>([]);
  const { data, isLoading, refetch } = useGetArchiveQuery();
  const [isNotFocus, setIsNotFocus] = React.useState(false);
  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
  useEffect(() => {
    pelack.join("").length === 8
      ? setSearchQuery(() =>
          data!.filter(
            (item) => item.machineDetails.pelack.join("") === pelack.join("")
          )
        )
      : setSearchQuery(() => []);
  }, [pelack]);
  const presshandle = (item: any) => {
    router.push({
      pathname: "/repairmanager/showrequestdetails",
      params: {
        id: item.machineDetails._id
      }
    });
  };
  return (
    <View
      style={[
        styles.container,
        {
          marginTop: forign ? 0 : 50
        }
      ]}
    >
      {forign ? <HeaderBack /> : null}
      <View style={{ top: -16 }}>
        <Pelack setPelack={setPelack} label="جستجو" type="subheader" />
      </View>
      <Line />
      {isLoading ? <Loader /> : null}

      <FlashList
        data={searchQuery.length > 0 ? searchQuery : data}
        keyExtractor={(item) => item._id.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <EmptyList
            title={`ماشینی آرشیو نشده است `}
            style={{ width: "100%", height: "100%" }}
          />
        )}
        estimatedItemSize={50}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity onPress={() => presshandle(item)}>
              <ArchiveItem
                kilometer={item.machineDetails.kilometers.kilometer.toString()}
                model={`${item.machine.type}-${item.machine.model}-${item.machine.description}`}
                pelak={item.machineDetails.pelack}
                statuse={""}
                type={"own"}
                color={[Colors.dark.background, Colors.dark.text_with]}
                iamge={item.machine.image}
                avatar={{
                  imageprofile: item.fleetManagerDetails
                    ? item.fleetManagerDetails.logo
                    : item.driverDetaile.imageprofile,
                  name: item.fleetManagerDetails
                    ? item.fleetManagerDetails!.workshop
                    : item.driverDetaile.name
                }}
                style={{
                  width: "100%",
                  borderRadius: 0,
                  justifyContent: "center",
                  alignItems: "center"
                }}
                acceptanceAt={item?.dateAction?.acceptanceAt || ""}
                delivered={convertToPersianDateTime(item.lastStatus.createdAt)}
              />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Archive;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20
  },
  search: {
    ...getRTLStyle()
  }
});
