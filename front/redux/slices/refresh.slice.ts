import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface Initial {
  isRefresh: boolean;
  message: string;
}
const initialState: Initial = {
  isRefresh: false,
  message: ""
};
export const refreshSlice = createSlice({
  name: "refreshToUpade",
  initialState,
  reducers: {
    setRefresh: (state, action: PayloadAction<Initial>) => {
      state.isRefresh = action.payload.isRefresh;
      state.message = action.payload.message;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setRefresh } = refreshSlice.actions;

export default refreshSlice.reducer;
