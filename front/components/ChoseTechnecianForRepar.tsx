import { ITechniciansDetails } from "@/interface/fleet.interface";
import { Activiation } from "@/interface/repair_item.interface";
import {
  useAsignTechnecianMutation,
  useGetAllTechnecianQuery,
  useRemoveAsignTechnecianMutation
} from "@/services/repairmangApi";
import React, { useEffect } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import EmptyList from "./EmptyList";
import Label from "./Label";
import TechItemList from "./TechItemList";

type Props = {
  item: any;
  idr: string;
  selected?: ITechniciansDetails[];
};

const ChoseTechnecianForRepar = ({ item, idr, selected }: Props) => {
  const { data, error, refetch } = useGetAllTechnecianQuery({
    status: Activiation.ACTIVE
  });
  const [asignTechnecian, { reset, isSuccess, isLoading }] =
    useAsignTechnecianMutation();
  const [
    removeAsignTechnecian,
    {
      reset: resetRemove,
      isSuccess: isRemoveSuccess,
      isLoading: isRemoveLoading
    }
  ] = useRemoveAsignTechnecianMutation({
    fixedCacheKey: "up-date-repair"
  });
  const [selectedTech, setSelectedTech] = React.useState<string>("");

  useEffect(() => {
    if (selectedTech) {
      const splist = selectedTech.split("_");
      if (splist[0] === "add") {
        asignTechnecian({
          idFiled: item,
          requestId: idr,
          uidTechnician: splist[1]
        });
      } else {
        removeAsignTechnecian({
          idFiled: item,
          requestId: idr,
          uidTechnician: splist[1]
        });
      }
      reset();
    }
  }, [selectedTech]);

  return (
    <View style={styles.container}>
      <Label lable="انتخاب تکسین" type="caption" />
      <FlatList
        data={data}
        keyExtractor={(item) => item._id.toString()}
        showsVerticalScrollIndicator={false}
        style={{ width: "100%" }}
        onEndReachedThreshold={0.5}
        initialNumToRender={10} // Render a limited number of items initially for performance
        maxToRenderPerBatch={5} // Number of items rendered per batch
        windowSize={5}
        removeClippedSubviews={true} // Improve memory consumption
        contentContainerStyle={{ flexGrow: data?.length ? 0 : 1 }} // Handle empty list nicely
        ListEmptyComponent={() => (
          <EmptyList style={{}} title={`لیست خالی می باشد`} />
        )}
        renderItem={({ item, index }) => {
          const isSelect = selected?.find((i) => i._id === item._id);
          return (
            <TechItemList
              item={item}
              index={index}
              selected={isSelect ? true : false}
              cordinate={50}
              showDes={false}
              switchHandle
              setSelectedTech={setSelectedTech}
            />
          );
        }}
      />
    </View>
  );
};

export default ChoseTechnecianForRepar;

const styles = StyleSheet.create({
  container: {
    width: "100%",

    paddingHorizontal: 20,
    paddingBottom: 20
  }
});
