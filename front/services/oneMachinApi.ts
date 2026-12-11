import { apiSlice } from "@/config/apiSlice";
import { IResiveMachine } from "@/interface/machine";
import { setOneMashine } from "@/redux/slices/oneMachinShowSlice";

export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOnMachinShow: builder.query<IResiveMachine, { idm: string }>({
      query: (body) => ({
        url: "driver/machine/getone",
        headers: {
          "Content-Type": "application/json"
        },
        method: "POST",
        body
      }),
      providesTags: (result, error, arg) =>
        result ? ["onMachinShow"] : ["onMachinShow"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setOneMashine(data));
        } catch (error) {}
      }
    })
  }),
  overrideExisting: true
});

export const { useGetOnMachinShowQuery } = profileApi;
