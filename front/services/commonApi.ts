import { apiSlice } from "@/config/apiSlice";
import {
  GasEntry,
  LCSKeep,
  LCSOLVEProblem,
  ReportDrimEntry
} from "@/interface/common.i";
import { AmarTask, IAccound } from "@/interface/user_type.t";

export const commonApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addReapairmentItem: builder.mutation({
      query: (body) => ({
        url: "repair/repairment/add",
        body,
        method: "POST"
      }),
      invalidatesTags: ["reapringTechOne"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    updateReapairmentItem: builder.mutation({
      query: (body) => ({
        url: "repair/repairment/update",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["reapringTechOne"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    addEquepmentItem: builder.mutation({
      query: (body) => ({
        url: "repair/equepment/add",
        body,
        method: "POST"
      }),
      invalidatesTags: ["reapringTechOne"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    updateEquepmentItem: builder.mutation({
      query: (body) => ({
        url: "repair/equepment/update",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["reapringTechOne"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    mediaActions: builder.mutation({
      query: (body) => ({
        url: "repair/media/action",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["reapringTechOne"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    singout: builder.mutation<void, void>({
      query: () => ({
        url: "common/logout",
        method: "POST"
      }),
      invalidatesTags: [],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    lckeep: builder.query<LCSKeep[], void>({
      query: () => ({
        url: "repair/learning/lCKeep",
        headers: {
          "Content-Type": "application/json"
        },

        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["repairdListDriver"] : ["repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
      }
    }),
    lcsolve: builder.query<LCSOLVEProblem[], void>({
      query: () => ({
        url: "repair/learning/lCSolve",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["repairdListDriver"] : ["repairdListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
      }
    }),
    addUserAccess: builder.mutation({
      query: (body) => ({
        url: "user/account/add",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["allUserAccess"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    permissionInitial: builder.mutation({
      query: (body) => ({
        url: "common",
        body,
        method: "POST"
      })
    }),
    getUrl: builder.query<{ role: string; uri: any }, void>({
      query: () => ({
        url: "common",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      })
    }),
    addGas: builder.mutation({
      query: (body) => ({
        url: "user/gas",
        body,
        method: "POST"
      }),
      invalidatesTags: ["gasList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    getMachibeGasList: builder.query<GasEntry[], { idm: string }>({
      query: ({ idm }) => ({
        url: `user/gas/${idm}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["gasList"] : ["gasList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
      }
    }),
    addReportDriver: builder.mutation({
      query: (body) => ({
        url: "user/driver/report",
        body,
        method: "POST"
      }),
      invalidatesTags: ["ReportListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    getMachibeReportList: builder.query<ReportDrimEntry[], { idm: string }>({
      query: ({ idm }) => ({
        url: `user/report/driver/${idm}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["ReportListDriver"] : ["ReportListDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
      }
    }),
    getAllAccounds: builder.query<IAccound[], void>({
      query: () => ({
        url: "user/accounds",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      })
    }),
    getAmarTasks: builder.query<AmarTask, { userId: string }>({
      query: ({ userId }) => ({
        url: `employment/task/amar/${userId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      })
    })
  }),

  overrideExisting: true
});

export const {
  useAddReapairmentItemMutation,
  useUpdateReapairmentItemMutation,
  useAddEquepmentItemMutation,
  useUpdateEquepmentItemMutation,
  useMediaActionsMutation,
  useSingoutMutation,
  useLckeepQuery,
  useLcsolveQuery,
  useAddUserAccessMutation,
  usePermissionInitialMutation,
  useGetUrlQuery,

  useAddGasMutation,
  useGetMachibeGasListQuery,

  useAddReportDriverMutation,
  useGetMachibeReportListQuery,
  useGetAllAccoundsQuery,
  useGetAmarTasksQuery
} = commonApi;
