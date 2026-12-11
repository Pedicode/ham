import { apiSlice } from "@/config/apiSlice";
import { IResiveMachinList } from "@/interface/machine";

export const machinApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllMachin: builder.query<IResiveMachinList[], void>({
      query: () => ({
        url: "driver/machine",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),

      providesTags: (result, error, arg) =>
        result ? ["allMachinList"] : ["allMachinList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        // if (data.length > 0) {
        //   //   dispatch(setPostUserClear());
        //   //   dispatch(setAllPostsUser(data));
        // }
      }
    }),

    addMachineUser: builder.mutation({
      query: (body) => ({
        url: "driver/machine/add",
        body,
        method: "POST"
      }),
      invalidatesTags: ["allMachinList"],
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

export const { useAddMachineUserMutation, useGetAllMachinQuery } = machinApi;
