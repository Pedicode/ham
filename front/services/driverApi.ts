import { apiSlice } from "@/config/apiSlice";
import { IFee, RequestRepairDetails } from "@/interface/request.interface";
import { IOperation, operationDoing } from "@/interface/technecian";

export const deriverApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    dliveryFormDriver: builder.mutation({
      query: (body) => ({
        url: "driver/delivery",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestRepairDriver", "repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getRepairedList: builder.query<RequestRepairDetails[], { mid: string }>({
      query: (body) => ({
        url: "driver/repaired/list",
        headers: {
          "Content-Type": "application/json"
        },
        body: body,
        method: "POST"
      }),
      providesTags: (result, error, arg) =>
        result ? ["repairdListDriver"] : ["repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
      }
    }),
    acceptSendDateDriver: builder.mutation({
      query: (body) => ({
        url: "driver/acceptsenddate",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestRepairDriver", "repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    checupActionDriver: builder.mutation({
      query: (body) => ({
        url: "driver/request/checkup/action",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestRepairDriver", "repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    acceptChecupDriver: builder.mutation({
      query: (body) => ({
        url: "driver/requst/final/action",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestRepairDriver", "repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    acceptFormDriver: builder.mutation({
      query: (body) => ({
        url: "driver/accept/form",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["requestRepairDriver", "repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getFee: builder.query<IFee, { idr: string }>({
      query: ({ idr }) => ({
        url: `user/request/fee/${idr}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => (result ? ["getFee"] : ["getFee"]),
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
      }
    }),
    modifyKilometer: builder.mutation({
      query: (body) => ({
        url: "driver/profile/modify/kilometer",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["onMachinShow", "onMachinShow"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    modifyMachine: builder.mutation({
      query: (body) => ({
        url: "driver/profile/modify/machine",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["onMachinShow", "onMachinShow"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getCarwashDriver: builder.query<operationDoing[], { idMachine: string }>({
      query: ({ idMachine }) => ({
        url: `driver/carwash/${idMachine}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "carwashDriver", id: item._id }))
          : ["allcarwashRepair"]
      // Refetch every 30 seconds
    }),
    getChangeOilDriver: builder.query<IOperation[], { idMachine: string }>({
      query: ({ idMachine }) => ({
        url: `driver/chaingeoil/${idMachine}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "chaingeOilDriver", id: item._id }))
          : ["chaingeOilDriver"]
      // Refetch every 30 seconds
    })
  }),

  overrideExisting: true
});

export const {
  useDliveryFormDriverMutation,
  useGetRepairedListQuery,
  useAcceptSendDateDriverMutation,
  useChecupActionDriverMutation,
  useAcceptChecupDriverMutation,
  useAcceptFormDriverMutation,
  useGetFeeQuery,
  useModifyKilometerMutation,
  useModifyMachineMutation,
  useGetCarwashDriverQuery,
  useGetChangeOilDriverQuery
} = deriverApi;
