import { apiSlice } from "@/config/apiSlice";
import { Connection, IUserAmar } from "@/interface/admin.t";

export const adminApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addMachineAdmin: builder.mutation({
      query: (body) => ({
        url: "admin/machine/create",
        body,
        method: "POST"
      }),
      invalidatesTags: ["machineList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    addServicesAdmin: builder.mutation({
      query: (body) => ({
        url: "admin/service/add",
        body,
        method: "POST"
      }),
      invalidatesTags: ["allServiceAdmin"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    addRepairItemsAdmin: builder.mutation({
      query: (body) => ({
        url: "admin/reparsetting/create",
        body,
        method: "POST"
      }),
      invalidatesTags: ["reapirItem"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    addServiceLearningAdmin: builder.mutation({
      query: (body) => ({
        url: "admin/learning/lcKeep",
        body,
        method: "POST"
      }),
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    addPerLearningAdmin: builder.mutation({
      query: (body) => ({
        url: "admin/learning/lcsolveproblem",
        body,
        method: "POST"
      }),
      invalidatesTags: ["repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    getConnection: builder.query<Connection[], void>({
      query: () => ({
        url: "admin/connection",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: ["connection"]
      // Refetch every 30 seconds
    }),
    getUserAmar: builder.query<IUserAmar, void>({
      query: () => ({
        url: "admin/amar/user",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      })
      // Refetch every 30 seconds
    }),
    statuseUser: builder.mutation({
      query: (body) => ({
        url: "admin/user/statuse",
        body,
        method: "POST"
      }),
      invalidatesTags: ["accessCount"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    })
  }),
  overrideExisting: true
});

export const {
  useAddMachineAdminMutation,
  useAddServicesAdminMutation,
  useAddRepairItemsAdminMutation,
  useAddServiceLearningAdminMutation,
  useAddPerLearningAdminMutation,
  useGetConnectionQuery,
  useGetUserAmarQuery,
  useStatuseUserMutation
} = adminApi;
