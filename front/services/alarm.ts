import { apiSlice } from "@/config/apiSlice";
import { IAllarm } from "@/interface/alarm.i";

export const alarmApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addAlarm: builder.mutation({
      query: (body) => ({
        url: "alarm",
        body,
        method: "POST"
      }),
      invalidatesTags: ["listAlarmUser"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),

    getAlarm: builder.query<IAllarm[], void>({
      query: () => ({
        url: `alarm`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["listAlarmUser"] : ["listAlarmUser"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    })
  }),
  overrideExisting: true
});

export const { useAddAlarmMutation, useGetAlarmQuery } = alarmApi;
