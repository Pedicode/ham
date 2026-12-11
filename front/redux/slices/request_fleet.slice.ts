import { RepairRequestData } from "@/interface/fleet.interface";
import { CheckUp, ReapringTech } from "@/interface/technecian";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface Initial {
  items: RepairRequestData | CheckUp | null | ReapringTech;
}
const initialState: Initial = {
  items: null
};
export const requestFleetSlice = createSlice({
  name: "requestFleet",
  initialState,
  reducers: {
    setRequestFleet: (state, action: PayloadAction<Initial>) => {
      state.items = action.payload.items;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setRequestFleet } = requestFleetSlice.actions;

export default requestFleetSlice.reducer;
