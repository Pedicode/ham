import { apiSlice } from "@/config/apiSlice";
import { GasFleet } from "@/interface/common.i";
import {
  AmarFleet,
  CheckupRedaerFleet,
  DriverMAchine,
  FleetManager,
  ICountMachinFleet,
  IMachinDitails,
  IResponseDriverList,
  IStatusAmar,
  IUnitAllMachine,
  IUnits,
  RepairingFleet,
  RepairRequestData,
  ReportMachine
} from "@/interface/fleet.interface";
import { setRequestFleet } from "@/redux/slices/request_fleet.slice";

export const machineListApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllDrivers: builder.query<IResponseDriverList[], void>({
      query: () => ({
        url: "fleetmanager/drivers",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({ type: "driversList", id: driver._id }))
          : [{ type: "driversList" }]
      // Refetch every 30 seconds
    }),
    getAllRequest: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/request",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),

      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({ type: "requestList", id: driver._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getWorkShopPlace: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/request/getworkshopplace",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({ type: "requestList", id: driver._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getAllRequestToRepair: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/request/sendtorepair",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({ type: "requestList", id: driver._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getAllRequestWating: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/request/waiting",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({ type: "requestList", id: driver._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getAllRequestWatingSendMachine: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/request/waitingsendcar",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({ type: "requestList", id: driver._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getAmar: builder.query<IStatusAmar, void>({
      query: () => ({
        url: "fleetmanager/satistifict",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),

      providesTags: (result, error, arg) => [{ type: "fleetAtistifict" }]
      // Refetch every 30 seconds
    }),
    getMachiens: builder.query<FleetManager, void>({
      query: () => ({
        url: "fleetmanager/machines",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "fleetMachines" }]
      // Refetch every 30 seconds
    }),
    updateStatusRequestItem: builder.mutation({
      query: (body) => ({
        url: "fleetmanager/requst/status",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "requestList" }],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    addRequestUpdate: builder.mutation({
      query: (body) => ({
        url: "fleetmanager/requst/item/add",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    sendReqRepair: builder.mutation({
      query: (body) => ({
        url: "fleetmanager/requst/sendtorepairmanager",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    checkupReaderFleetManger: builder.query<CheckupRedaerFleet, { id: string }>(
      {
        query: ({ id }) => ({
          url: `fleetmanager/request/checkup/accept/${id}`,
          headers: {
            "Content-Type": "application/json"
          },
          method: "GET"
        }),
        providesTags: (result, error, arg) => [{ type: "checupFleetRedaer" }]
      }
    ),
    actionStatusFleet: builder.mutation({
      query: (body) => ({
        url: "fleetmanager/request/checkup/action",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["checupFleetRedaer"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    finalRequstFleet: builder.mutation({
      query: (body) => ({
        url: "fleetmanager/requst/repair/final/action",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "requestList" }],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getUnits: builder.query<IUnits[], void>({
      query: () => ({
        url: "fleetmanager/units",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({ type: "unitsList", id: driver._id }))
          : [{ type: "unitsList" }]
      // Refetch every 30 seconds
    }),
    getAllRequestRepairing: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/request/repairing",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({
              type: "requestReparing",
              id: driver._id
            }))
          : [{ type: "requestReparing" }]
      // Refetch every 30 seconds
    }),
    getAllRequestRepaired: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/request/repaired",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({
              type: "requestRepaired",
              id: driver._id
            }))
          : [{ type: "requestRepaired" }]
      // Refetch every 30 seconds
    }),
    repairingFleet: builder.query<RepairingFleet, { idrequest: string }>({
      query: ({ idrequest }) => ({
        url: `fleetmanager/request/${idrequest}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "checupRedaer" }]
    }),
    getAllRequestDelivering: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/repairing/deliveringfleet",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({
              type: "requestdelivering",
              id: driver._id
            }))
          : [{ type: "requestdelivering" }]
      // Refetch every 30 seconds
    }),
    getAllRequestDelivered: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "fleetmanager/repairing/deliveredfleet",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({
              type: "requestdelivered",
              id: driver._id
            }))
          : [{ type: "requestdelivered" }]
      // Refetch every 30 seconds
    }),
    getMachineDriver: builder.query<DriverMAchine[], { idderiver: string }>({
      query: ({ idderiver }) => ({
        url: `fleetmanager/driver/machine/${idderiver}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "allmachinedriver" }]
    }),
    statusChangeDriver: builder.mutation({
      query: (body) => ({
        url: "fleetmanager/driver/machine",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "allmachinedriver" }],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    }),
    getMachinCountModel: builder.query<ICountMachinFleet[], void>({
      query: () => ({
        url: "fleetmanager/machin/count",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({
              type: "fleetMachines"
            }))
          : [{ type: "fleetMachines" }]
      // Refetch every 30 seconds
    }),
    getMachinDetails: builder.query<IMachinDitails, { idmachin: string }>({
      query: ({ idmachin }) => ({
        url: `repair/machin/${idmachin}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "detailMachine" }]
      // Refetch every 30 seconds
    }),
    getMachinUnit: builder.query<IUnitAllMachine, { idf: string }>({
      query: ({ idf }) => ({
        url: `fleetmanager/units/${idf}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "detailMachineUnit" }]
      // Refetch every 30 seconds
    }),
    getAllReportMachine: builder.query<ReportMachine[], void>({
      query: () => ({
        url: "fleetmanager/machine/report",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((driver) => ({
              type: "allreportm",
              id: driver._id
            }))
          : [{ type: "allreportm" }]
      // Refetch every 30 seconds
    }),
    getAmarFleet: builder.query<AmarFleet, void>({
      query: () => ({
        url: "fleetmanager/amar/repair",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),

      providesTags: (result, error, arg) => [{ type: "fleetAtistifict" }]
      // Refetch every 30 seconds
    }),
    getGasMachineUnic: builder.query<GasFleet, { machinId: string }>({
      query: ({ machinId }) => ({
        url: `fleetmanager/gas/${machinId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "checupRedaer" }]
    }),
    getAllGasMachineList: builder.query<GasFleet, void>({
      query: () => ({
        url: `fleetmanager/gas`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "checupRedaer" }]
    })
  }),

  overrideExisting: true
});

export const {
  useGetAllDriversQuery,
  useGetAllRequestQuery,
  useGetAmarQuery,
  useGetMachiensQuery,
  useUpdateStatusRequestItemMutation,
  useAddRequestUpdateMutation,
  useSendReqRepairMutation,
  useGetAllRequestToRepairQuery,
  useGetAllRequestWatingQuery,
  useGetAllRequestWatingSendMachineQuery,
  useGetWorkShopPlaceQuery,
  useCheckupReaderFleetMangerQuery,
  useActionStatusFleetMutation,
  useFinalRequstFleetMutation,
  useGetUnitsQuery,
  useGetAllRequestRepairingQuery,
  useGetAllRequestRepairedQuery,
  useRepairingFleetQuery,
  useGetAllRequestDeliveringQuery,
  useGetAllRequestDeliveredQuery,
  useGetMachineDriverQuery,
  useStatusChangeDriverMutation,
  useGetMachinCountModelQuery,
  useGetMachinDetailsQuery,
  useGetMachinUnitQuery,
  useGetAllReportMachineQuery,
  useGetAmarFleetQuery,

  useGetAllGasMachineListQuery,
  useGetGasMachineUnicQuery
} = machineListApi;
