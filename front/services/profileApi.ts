import { apiSlice } from "@/config/apiSlice";
import { IUserAccess } from "@/interface/common.i";
import { setProfile, TResponseProfile } from "../redux/slices/profile.slice";

export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<TResponseProfile, void>({
      query: () => ({
        url: "user/profile",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["profile"] : ["profile"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data) {
            dispatch(setProfile(data));
          }
        } catch (error) {}
      }
    }),
    updateProfile: builder.mutation({
      query: (body) => ({
        url: "user/profile/modify",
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
    }),
    updateProfileDriver: builder.mutation({
      query: (body) => ({
        url: "user/driver/modify",
        body,
        method: "POST"
      }),
      invalidatesTags: ["driversList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    emplyeUpdate: builder.mutation({
      query: (body) => ({
        url: "user/employe/modify",
        body,
        method: "POST"
      }),
      invalidatesTags: ["accessCount", "profile"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    getAllAccessUser: builder.query<IUserAccess, void>({
      query: () => ({
        url: "user/account",
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["accessCount"] : ["accessCount"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    }),

    changeAccessUser: builder.mutation({
      query: (body) => ({
        url: "user/account/status",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["accessCount"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    changePassword: builder.mutation({
      query: (body) => ({
        url: "user/profile/changepassword",
        body,
        method: "PUT"
      }),
      invalidatesTags: ["accessCount"],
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
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetAllAccessUserQuery,
  useChangeAccessUserMutation,
  useChangePasswordMutation,
  useEmplyeUpdateMutation,
  useUpdateProfileDriverMutation
} = profileApi;
