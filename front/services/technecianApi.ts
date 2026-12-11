import { apiSlice } from "@/config/apiSlice";
import {
  CheckUp,
  IAllResponseCarwashTech,
  IChangeOilRecord,
  IResponseCarwashTech,
  IResponseWorkshop,
  ReapringTechList,
  ReapringTechOne,
  TechAmar
} from "@/interface/technecian";
import { setRequestFleet } from "@/redux/slices/request_fleet.slice";

export const technecianApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getWorkshop: builder.query<IResponseWorkshop[], void>({
      query: () => ({
        url: "technecian/workshop/list",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "workshopList", id: item._id }))
          : ["workshopList"]
      // Refetch every 30 seconds
    }),
    addWorkShop: builder.mutation({
      query: (body) => ({
        url: "technecian/workshop/add",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["workshopList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getAllCheckup: builder.query<CheckUp[], void>({
      query: () => ({
        url: "technecian/checkup",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "checkupList", id: item._id }))
          : ["checkupList"]
      // Refetch every 30 seconds
    }),
    addCheckup: builder.mutation({
      query: (body) => ({
        url: "technecian/checkup/initial",
        body,
        method: "POST"
      }),
      invalidatesTags: ["checkupList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    finishedCheckup: builder.mutation({
      query: (body) => ({
        url: "technecian/checkup/initial/finished",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["checkupList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          //dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    cartableAmar: builder.query<TechAmar, void>({
      query: () => ({
        url: "technecian/cartable/amar",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => ["cartableAmar"]
      // Refetch every 30 seconds
    }),
    repairingTechnecian: builder.query<ReapringTechList[], void>({
      query: () => ({
        url: `technecian/repairing`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "reapringTech" }]
    }),
    getOneRepairingTech: builder.query<ReapringTechOne, { idr: string }>({
      query: ({ idr }) => ({
        url: `technecian/repairing/${idr}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "reapringTechOne" }]
    }),
    finishedRepairingItem: builder.mutation({
      query: (body) => ({
        url: "technecian/request/item/finished",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["reapringTechOne", "reapringTech", "reapairedTech"]
    }),
    repairedTechnecian: builder.query<ReapringTechList[], void>({
      query: () => ({
        url: `technecian/repaired`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "reapairedTech" }]
    }),
    getOneRepairedTech: builder.query<ReapringTechOne, { idr: string }>({
      query: ({ idr }) => ({
        url: `technecian/repaired/${idr}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "reapairedTech" }]
    }),
    addCarwash: builder.mutation({
      query: (body) => ({
        url: "technecian/carwash/add",
        body,
        method: "POST"
      }),
      invalidatesTags: ["carwash"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getCarwashTech: builder.query<IResponseCarwashTech[], { type: string }>({
      query: ({ type }) => ({
        url: `technecian/carwash/type/${type}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "carwash", id: item._id }))
          : ["carwash"]
      // Refetch every 30 seconds
    }),
    finishCarwash: builder.mutation({
      query: (body) => ({
        url: "technecian/carwash/finished",
        body,
        method: "POST"
      }),
      invalidatesTags: ["carwashFinished", "carwash", "allcarwash"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getAllCarwashTech: builder.query<
      IAllResponseCarwashTech[],
      { type: string }
    >({
      query: ({ type }) => ({
        url: `technecian/carwash/alltype/${type}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "allcarwash", id: item._id }))
          : ["allcarwash"]
      // Refetch every 30 seconds
    }),
    addChangeOil: builder.mutation({
      query: (body) => ({
        url: "technecian/changeoil/add",
        body,
        method: "POST"
      }),
      invalidatesTags: ["oilChaineListTech"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // dispatch(setRequestFleet({ items: data }));
        } catch (error) {}
      }
    }),
    getAllChangeOilTech: builder.query<IChangeOilRecord[], void>({
      query: () => ({
        url: "technecian/changeoil",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result
          ? result.map((item) => ({ type: "oilChaineListTech", id: item._id }))
          : ["oilChaineListTech"]
    })
  }),

  overrideExisting: true
});

export const {
  useGetWorkshopQuery,
  useAddWorkShopMutation,
  useGetAllCheckupQuery,
  useAddCheckupMutation,
  useFinishedCheckupMutation,
  useCartableAmarQuery,
  useRepairingTechnecianQuery,
  useGetOneRepairingTechQuery,
  useFinishedRepairingItemMutation,
  useRepairedTechnecianQuery,
  useGetOneRepairedTechQuery,
  useAddCarwashMutation,
  useGetCarwashTechQuery,
  useFinishCarwashMutation,
  useGetAllCarwashTechQuery,
  useAddChangeOilMutation,
  useGetAllChangeOilTechQuery
} = technecianApi;
