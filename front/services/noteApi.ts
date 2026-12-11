import { apiSlice } from "@/config/apiSlice";
import { NoteReciver } from "@/interface/note.i";

export const noteApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    noteText: builder.mutation({
      query: (body) => ({
        url: "note/text",
        body,
        method: "POST"
      }),
      invalidatesTags: ["contactnoteList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    noteFiles: builder.mutation({
      query: (body) => ({
        url: "note/uploads",
        body,
        method: "POST"
      }),
      invalidatesTags: ["contactnoteList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // data && dispatch(setPostUser(data));
        } catch (error) {}
      }
    }),
    getnote: builder.query<NoteReciver, { machineId: string }>({
      query: ({ machineId }) => ({
        url: `note/${machineId}`,
        headers: {
          "Content-Type": "application/json"
        },
        method: "GET"
      }),
      providesTags: (result, error, arg) =>
        result ? ["contactnoteList"] : ["contactnoteList"],
      async onQueryStarted(body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {}
      }
    })
  }),
  overrideExisting: true
});

export const { useNoteTextMutation, useNoteFilesMutation, useGetnoteQuery } =
  noteApi;
