import { apiSlice } from "@/config/apiSlice";
import { GroupedContactByDate, IMenu } from "@/interface/employe.i";
import { ITaskREsiveToday } from "@/interface/repair_item.interface";

export const repairManagerListApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTodayTaskEmploye: builder.query<ITaskREsiveToday[], void>({
      query: () => ({
        url: `employment/employe/task/today`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "todayTask" }]
    }),

    getRottenTaskEmplye: builder.query<ITaskREsiveToday[], void>({
      query: () => ({
        url: `employment/employe/task/roteen`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "roteenTask" }]
    }),
    getCalenderTaskEmplye: builder.query<ITaskREsiveToday[], void>({
      query: () => ({
        url: `employment/employe/task/calender`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "calenderTaskEmploye" }]
    }),
    getFullowupTaskEmploye: builder.query<ITaskREsiveToday[], void>({
      query: () => ({
        url: `employment/employe/task/fullowup/`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "fullowupTask" }]
    }),
    getClosedTaskEmploye: builder.query<ITaskREsiveToday[], void>({
      query: () => ({
        url: `employment/employe/task/closed`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "closeTask" }]
    }),
    addReportEmploye: builder.mutation({
      query: (body) => ({
        url: "employment/employe/report",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["reportEmplye"]
    }),
    getReportEmploye: builder.query<GroupedContactByDate[], void>({
      query: () => ({
        url: "employment/employe/report",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "reportEmplye" }]
    }),
    getReportEmployeById: builder.query<
      GroupedContactByDate[],
      { uid: string }
    >({
      query: ({ uid }) => ({
        url: `employment/employe/report/${uid}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "reportEmplye" }]
    }),
    getMenu: builder.query<IMenu, void>({
      query: () => ({
        url: "employment/menu",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "reportEmplye" }]
    })
  }),

  overrideExisting: true
});

export const {
  useGetTodayTaskEmployeQuery,
  useGetRottenTaskEmplyeQuery,
  useGetFullowupTaskEmployeQuery,
  useGetClosedTaskEmployeQuery,
  useAddReportEmployeMutation,
  useGetReportEmployeQuery,
  useGetReportEmployeByIdQuery,

  useGetCalenderTaskEmplyeQuery,
  useGetMenuQuery
} = repairManagerListApi;
