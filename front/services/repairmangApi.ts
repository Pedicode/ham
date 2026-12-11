import { apiSlice } from "@/config/apiSlice";
import {
  CheckupReader,
  IMachinDitails,
  Repairing,
  RepairRequestData
} from "@/interface/fleet.interface";
import {
  Activiation,
  EmplyeUser,
  IAmarRepair,
  ICustomer,
  ICustomerAmar,
  IRepairItem,
  ITaskREsiveToday,
  ITechnicianDetails,
  ResponseAccept
} from "@/interface/repair_item.interface";
import { IChekListForm, IMachineType } from "@/interface/request.interface";
import { IContactAsk } from "@/interface/task.i";
import {
  IAllResponseCarwashTech,
  ICarwashList,
  IChangeOilRecord
} from "@/interface/technecian";
import { setRequestFleet } from "@/redux/slices/request_fleet.slice";

export const repairManagerListApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRequestRM: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/request",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),

      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "requestList", id: item._id }))
          : [{ type: "requestList" }]
    }),
    getAllConsidering: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/request/considering",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "requestList", id: item._id }))
          : [{ type: "requestList" }]
    }),
    getAllConsideringById: builder.query<RepairRequestData, { idr: string }>({
      query: ({ idr }) => ({
        url: `repairmanager/request/considering/${idr}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "requestList" }]
    }),
    getWaitingToAccept: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/request/waitingtoaccept",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "requestList", id: item._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getAcceptToRepairing: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/request/accepttorepairing",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "requestList", id: item._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getRepairing: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/request/repairing",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "requestList", id: item._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    getWatingSendMachin: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/request/watingsendmachin",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "requestList", id: item._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    actionRequest: builder.mutation({
      query: (body) => ({
        url: "repairmanager/requst/action",
        body,
        method: "PUT"
      }),

      invalidatesTags: ["requestList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    acceptMachine: builder.mutation({
      query: (body) => ({
        url: "repairmanager/requst/acceptmachine",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getAllTechnecian: builder.query<
      ITechnicianDetails[],
      { status: Activiation }
    >({
      query: ({ status }) => ({
        url: `repairmanager/technecian/${status}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "technecianList", id: item._id }))
          : [{ type: "technecianList" }]
      // Refetch every 30 seconds
    }),
    statusTech: builder.mutation({
      query: (body) => ({
        url: "repairmanager/technecian/status",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "technecianList" }],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    asignTechnecian: builder.mutation({
      query: (body) => ({
        url: "repairmanager/technecian/asign",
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
    removeAsignTechnecian: builder.mutation({
      query: (body) => ({
        url: "repairmanager/technecian/asign/delete",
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
    checkupReader: builder.query<CheckupReader, { idrequest: string }>({
      query: ({ idrequest }) => ({
        url: `repairmanager/checkup/reader/${idrequest}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "checupRedaer" }]
    }),
    updateCheckupReader: builder.mutation({
      query: (body) => ({
        url: "repairmanager/checkup/update",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "checupRedaer" }],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    }),
    deleteChecupImage: builder.mutation({
      query: (body) => ({
        url: "repairmanager/checkup/image/delete",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "checupRedaer" }],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    }),
    deleteCheckupReader: builder.mutation({
      query: (body) => ({
        url: "repairmanager/checkup/delete",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "checupRedaer" }],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    }),
    amarRepairMnager: builder.query<IAmarRepair, void>({
      query: () => ({
        url: `repairmanager/dasboardsatistic`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "amarRepair" }]
    }),
    repairing: builder.query<Repairing, { idrequest: string }>({
      query: ({ idrequest }) => ({
        url: `repairmanager/repairing/${idrequest}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "checupRedaer" }]
    }),
    getIsReapaired: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/isrepaird",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "isReady", id: item._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    delivery: builder.mutation({
      query: (body) => ({
        url: "repairmanager/delivering",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "isReady" }]
    }),
    getDelivering: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/request/delivery",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "deliveryList", id: item._id }))
          : [{ type: "requestList" }]
      // Refetch every 30 seconds
    }),
    customers: builder.query<ICustomer[], void>({
      query: () => ({
        url: "repairmanager/customers",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "customers", id: item._id }))
          : [{ type: "customers" }]
      // Refetch every 30 seconds
    }),
    GetAllMachineType: builder.query<IMachineType[], void>({
      query: () => ({
        url: "repairmanager/accept/form/machine",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({
              type: "allMachineType",
              id: item._id
            }))
          : [{ type: "allMachineType" }]
      // Refetch every 30 seconds
    }),
    addMachinType: builder.mutation({
      query: (body) => ({
        url: "repairmanager/accept/form/machine/add",
        body,
        method: "POST"
      }),
      invalidatesTags: [{ type: "allMachineType" }]
    }),
    GetAllAcceptForm: builder.query<IChekListForm[], void>({
      query: () => ({
        url: "repairmanager/accept/form",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({
              type: "allAcceptForm",
              id: item._id
            }))
          : [{ type: "allAcceptForm" }]
      // Refetch every 30 seconds
    }),
    modifyAcceprFrmType: builder.mutation({
      query: (body) => ({
        url: "repairmanager/accept/modify",
        body,
        method: "POST"
      }),
      invalidatesTags: [{ type: "allAcceptForm" }]
    }),
    addAcceptListForm: builder.mutation({
      query: (body) => ({
        url: "repairmanager/accept/form/add",
        body,
        method: "POST"
      }),
      invalidatesTags: [{ type: "allAcceptForm" }]
    }),
    acceptRequestAction: builder.mutation({
      query: (body) => ({
        url: "repairmanager/request/accept/add",

        body,
        method: "POST"
      }),
      invalidatesTags: [{ type: "acceptRequest" }]
    }),
    getAcceptRequest: builder.query<ResponseAccept, { idr: string }>({
      query: ({ idr }) => ({
        url: `repairmanager/request/accept/${idr}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "acceptRequest" }]
    }),
    GetAllVisitForm: builder.query<IChekListForm[], void>({
      query: () => ({
        url: "repairmanager/visit",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({
              type: "visitList",
              id: item._id
            }))
          : [{ type: "visitList" }]
      // Refetch every 30 seconds
    }),
    modifyAllVisitType: builder.mutation({
      query: (body) => ({
        url: "repairmanager/visit/modify",
        body,
        method: "POST"
      }),
      invalidatesTags: [{ type: "visitList" }]
    }),
    addVisitListForm: builder.mutation({
      query: (body) => ({
        url: "repairmanager/visit/add",
        body,
        method: "POST"
      }),
      invalidatesTags: [{ type: "visitList" }]
    }),
    getArchive: builder.query<RepairRequestData[], void>({
      query: () => ({
        url: "repairmanager/archive",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),

      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "archive", id: item._id }))
          : [{ type: "archive" }]
    }),
    getAllChangeOilRep: builder.query<IChangeOilRecord[], void>({
      query: () => ({
        url: "repairmanager/changeoil",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "oilChaineListRep", id: item._id }))
          : ["oilChaineListRep"]
    }),
    getChangeOilNeedAproveRep: builder.query<IChangeOilRecord[], void>({
      query: () => ({
        url: "repairmanager/changeoil/approve",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({
              type: "oilChaineListApprove",
              id: item._id
            }))
          : ["oilChaineListApprove"]
    }),
    modifyOil: builder.mutation({
      query: (body) => ({
        url: "repairmanager/changeoil/approve/modify",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "oilChaineListRep" }, "oilChaineListApprove"]
    }),
    ApproveOil: builder.mutation({
      query: (body) => ({
        url: "repairmanager/changeoil/approve",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "oilChaineListRep" }, "oilChaineListApprove"]
    }),
    getAllCarwashRepair: builder.query<
      IAllResponseCarwashTech[],
      { type: string }
    >({
      query: ({ type }) => ({
        url: `repairmanager/carwash/${type}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "allcarwashRepair", id: item._id }))
          : ["allcarwashRepair"]
      // Refetch every 30 seconds
    }),
    getMachinDetailsRepair: builder.query<IMachinDitails, { idmachin: string }>(
      {
        query: ({ idmachin }) => ({
          url: `repairmanager/request/machin/${idmachin}`,
          headers: {
            "Content-Type": "application/json"
          },
          method: "GET"
        }),
        providesTags: (result, error, arg) => [{ type: "detailMachine" }]
        // Refetch every 30 seconds
      }
    ),
    getCustomerAmar: builder.query<ICustomerAmar, { idFleet: string }>({
      query: ({ idFleet }) => ({
        url: `repairmanager/customer/satistific/${idFleet}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "acceptRequest" }]
    }),
    listMachineFleeter: builder.query<IRepairItem[], { idFleet: string }>({
      query: ({ idFleet }) => ({
        url: `repairmanager/customer/machine/${idFleet}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "listMachineFleeter" }]
    }),
    listMachineCarwashItems: builder.query<ICarwashList, { pelack: string }>({
      query: ({ pelack }) => ({
        url: `repairmanager/carwash/list/${pelack}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "listMachinCarwqash" }]
    }),
    createEmplye: builder.mutation({
      query: (body) => ({
        url: "employment/create",
        body,
        method: "POST"
      }),
      invalidatesTags: [{ type: "listEmploye" }, "listEmploye"]
    }),
    editEmplye: builder.mutation({
      query: (body) => ({
        url: "employment/edit",
        body,
        method: "PUT"
      }),
      invalidatesTags: [{ type: "listEmploye" }, "listEmploye"]
    }),
    listEmplye: builder.query<EmplyeUser[], void>({
      query: () => ({
        url: `employment/list`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "listEmploye" }]
    }),
    getMenuEmplye: builder.query<string[], { ide: string }>({
      query: ({ ide }) => ({
        url: `employment/employe/menu/${ide}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "listEmploye" }]
    }),
    getTodayTask: builder.query<ITaskREsiveToday[], { userId: string }>({
      query: ({ userId }) => ({
        url: `employment/task/today/${userId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "todayTask" }]
    }),
    addTask: builder.mutation({
      query: (body) => ({
        url: "employment/task",
        body,
        method: "POST"
      }),
      invalidatesTags: [
        "todayTask",
        "roteenTask",
        "closeTask",
        "fullowupTask",
        "calenderTask"
      ]
    }),
    getTaskContentTask: builder.query<IContactAsk, { tid: string }>({
      query: ({ tid }) => ({
        url: `employment/task/content/${tid}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "contentTask" }]
    }),
    addTaskContent: builder.mutation({
      query: (body) => ({
        url: "employment/task/content",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["contentTask"]
    }),
    getRottenTask: builder.query<ITaskREsiveToday[], { userId: string }>({
      query: ({ userId }) => ({
        url: `employment/task/roteen/${userId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "roteenTask" }]
    }),
    getCalenderTask: builder.query<ITaskREsiveToday[], { userId: string }>({
      query: ({ userId }) => ({
        url: `employment/task/calender/${userId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "calenderTask" }]
    }),
    getFullowupTask: builder.query<ITaskREsiveToday[], { userId: string }>({
      query: ({ userId }) => ({
        url: `employment/task/fullowup/${userId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "fullowupTask" }]
    }),
    getClosedTask: builder.query<ITaskREsiveToday[], { userId: string }>({
      query: ({ userId }) => ({
        url: `employment/task/closed/${userId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "closeTask" }]
    }),
    modifyTask: builder.mutation({
      query: (body) => ({
        url: "employment/task/status",
        body,
        method: "PUT"
      })
    }),
    editTask: builder.mutation({
      query: (body) => ({
        url: "employment/task/modify",
        body,
        method: "POST"
      }),
      invalidatesTags: [
        "todayTask",
        "roteenTask",
        "closeTask",
        "fullowupTask",
        "calenderTask",
        "overtaskTask"
      ]
    }),
    getOverTaskTask: builder.query<ITaskREsiveToday[], { userId: string }>({
      query: ({ userId }) => ({
        url: `employment/task/overtask/${userId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "overtaskTask" }]
    })
  }),

  overrideExisting: true
});

export const {
  useGetRequestRMQuery,
  useGetAllConsideringQuery,
  useGetWaitingToAcceptQuery,
  useGetAcceptToRepairingQuery,
  useGetRepairingQuery,
  useActionRequestMutation,
  useGetWatingSendMachinQuery,
  useAcceptMachineMutation,
  useGetAllTechnecianQuery,
  useStatusTechMutation,
  useAsignTechnecianMutation,
  useRemoveAsignTechnecianMutation,
  useCheckupReaderQuery,
  useUpdateCheckupReaderMutation,
  useDeleteCheckupReaderMutation,
  useAmarRepairMnagerQuery,
  useRepairingQuery,
  useGetIsReapairedQuery,
  useDeliveryMutation,
  useGetDeliveringQuery,
  useCustomersQuery,

  useAddMachinTypeMutation,
  useGetAllMachineTypeQuery,

  useAddAcceptListFormMutation,
  useGetAllAcceptFormQuery,

  useGetAcceptRequestQuery,
  useAcceptRequestActionMutation,

  useGetAllVisitFormQuery,
  useAddVisitListFormMutation,
  useGetArchiveQuery,

  useGetAllChangeOilRepQuery,
  useGetChangeOilNeedAproveRepQuery,

  useModifyOilMutation,
  useApproveOilMutation,

  useGetAllCarwashRepairQuery,
  useGetMachinDetailsRepairQuery,

  useGetCustomerAmarQuery,
  useListMachineFleeterQuery,
  useModifyAcceprFrmTypeMutation,
  useModifyAllVisitTypeMutation,
  useListMachineCarwashItemsQuery,
  useCreateEmplyeMutation,
  useListEmplyeQuery,

  useAddTaskMutation,

  useGetTodayTaskQuery,
  useGetTaskContentTaskQuery,
  useAddTaskContentMutation,
  useGetRottenTaskQuery,
  useGetFullowupTaskQuery,
  useGetClosedTaskQuery,
  useModifyTaskMutation,
  useGetCalenderTaskQuery,
  useEditEmplyeMutation,
  useGetMenuEmplyeQuery,
  useGetOverTaskTaskQuery,
  useEditTaskMutation,
  useGetAllConsideringByIdQuery,

  useDeleteChecupImageMutation
} = repairManagerListApi;
