import { apiSlice } from "@/config/apiSlice";
import { ChatReciver, IFildeContact } from "@/interface/chat.i";

export const chatApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    chatText: builder.mutation({
      query: (body) => ({
        url: "chat/text",
        body,
        method: "POST"
      }),
      invalidatesTags: ["contactChatList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    chatFiles: builder.mutation({
      query: (body) => ({
        url: "chat/uploads",
        body,
        method: "POST"
      }),
      invalidatesTags: ["contactChatList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),

    getContacts: builder.query<IFildeContact[], void>({
      query: () => ({
        url: "chat/contacts",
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
    getChat: builder.query<ChatReciver, { idcontact: string }>({
      query: ({ idcontact }) => ({
        url: `chat/${idcontact}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["contactChatList"] : ["contactChatList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    })

    // changeAccessUser: builder.mutation({
    //   query: (body) => ({
    //     url: "user/account/status",
    //     body,
    //     method: "PUT"
    //   }),
    //   invalidatesTags: ["accessCount"],
    //   async onQueryStarted(body, { dispatch, queryFulfilled }) {
    //     try {
    //       const { data } = await queryFulfilled;
    //       // data && dispatch(setPostUser(data));
    //     } catch (error) {}
    //   }
    // }),
    // changePassword: builder.mutation({
    //   query: (body) => ({
    //     url: "user/profile/changepassword",
    //     body,
    //     method: "PUT"
    //   }),
    //   invalidatesTags: ["accessCount"],
    //   async onQueryStarted(body, { dispatch, queryFulfilled }) {
    //     try {
    //       const { data } = await queryFulfilled;
    //     } catch (error) {}
    //   }
    // })
  }),
  overrideExisting: true
});

export const {
  useChatTextMutation,
  useChatFilesMutation,
  useGetContactsQuery,
  useGetChatQuery
} = chatApi;
