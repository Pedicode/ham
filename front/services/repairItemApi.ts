import { apiSlice } from "@/config/apiSlice";
import { IChangeOilRecord } from "@/interface/technecian";

export const repairListApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReapirItem: builder.query<
      { _id: string; name: string; subType: string[] }[],
      void
    >({
      query: () => ({
        url: "repair/request/list",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["reapirItem"] : ["reapirItem"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    }),
    addMachineByOther: builder.mutation({
      query: (body) => ({
        url: "repair/machine/add",
        body,
        method: "POST"
      }),
      invalidatesTags: ["fleetMachines", "driversList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    registerRequestRepair: builder.mutation({
      query: (body) => ({
        url: "repair/accept/register/request",
        body,
        method: "POST"
      }),
      invalidatesTags: ["fleetMachines", "driversList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    getAllertChangeOil: builder.query<IChangeOilRecord, { idmachin: string }>({
      query: ({ idmachin }) => ({
        url: `repair/allert/${idmachin}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) => [{ type: "allertChangeOil" }]
      // Refetch every 30 seconds
    })
  }),
  overrideExisting: true
});

export const {
  useGetReapirItemQuery,
  useAddMachineByOtherMutation,
  useRegisterRequestRepairMutation,
  useGetAllertChangeOilQuery
} = repairListApi;
