import { apiSlice } from "@/config/apiSlice";
import { setProfile } from "@/redux/slices/profile.slice";

export const AuthSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    singin: builder.mutation({
      query: (body) => ({
        url: "auth/singin",
        body,
        method: "POST"
      }),
      invalidatesTags: ["singin"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          data && dispatch(setProfile(data));
        } catch (error) {}
      }
    }),
    registery: builder.mutation({
      query: (body) => ({
        url: "user/create",
        body,
        method: "POST"
      }),
      invalidatesTags: ["singin"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    autoSingin: builder.mutation({
      query: (body) => ({
        url: "user/accounds/singin",
        body,
        method: "POST"
      }),
      invalidatesTags: ["singin"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    })
  }),
  overrideExisting: true
});

export const {
  useSinginMutation,
  useRegisteryMutation,
  useAutoSinginMutation
} = AuthSlice;
