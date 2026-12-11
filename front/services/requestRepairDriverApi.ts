import { apiSlice } from "@/config/apiSlice";
import { RequestRepairDetails } from "@/interface/request.interface";

export const requestRepairDriverApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRequestRepair: builder.query<RequestRepairDetails, { mid: string }>({
      query: (body) => ({
        url: "driver/repair/request/list",
        headers: {
          "Content-Type": "application/json"
        },
        body: body,
        method: "POST"
      }),
      providesTags: (result, error, arg) =>
        result ? ["requestRepairDriver"] : ["requestRepairDriver"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
      }
    }),

    addRequestDriver: builder.mutation({
      query: (body) => ({
        url: "driver/repair/request",
        body,
        method: "POST"
      }),
      invalidatesTags: ["requestRepairDriver"],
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

export const { useAddRequestDriverMutation, useGetRequestRepairQuery } =
  requestRepairDriverApi;
