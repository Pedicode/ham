import { apiSlice } from "@/config/apiSlice";
import { setProfile, TResponseProfile } from "../redux/slices/profile.slice";
import { IMachinList } from "@/interface/machine";

export const machineListApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllMachine: builder.query<IMachinList[], void>({
      query: () => ({
        url: "user/machineslist",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["machineList"] : ["machineList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    })
  }),
  overrideExisting: true
});

export const { useGetAllMachineQuery } = machineListApi;
