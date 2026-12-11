import { RepairItem } from "@/interface/request.interface";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: RepairItem[] = [];
export const requestListSlice = createSlice({
  name: "requestList",
  initialState,
  reducers: {
    setRequestList: (state, action: PayloadAction<RepairItem[]>) => {
      return action.payload;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setRequestList } = requestListSlice.actions;

export default requestListSlice.reducer;
