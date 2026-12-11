import Loader from "@/components/Loader";
import RepairList from "@/components/RepairList";
import { useCheckupReaderFleetMangerQuery } from "@/services/fleetApi";
import { useRoute } from "@react-navigation/native";
import React from "react";
type Props = {};

const CheckupFleeter = (props: Props) => {
  const param: any = useRoute().params;
  const id = param?.id;

  if (!id) {
    return; // Prevent the query from running if the ID is undefined
  }
  const { data, isLoading, error } = useCheckupReaderFleetMangerQuery({ id });

  return (
    <>{isLoading ? <Loader /> : data ? <RepairList items={data} /> : null}</>
  );
};

export default CheckupFleeter;
