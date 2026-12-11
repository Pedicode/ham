import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface ITopTabBaget {
  type: "top" | "bottom";
  item: { index: number; count: number }[];
}
const initialState: ITopTabBaget = {
  type: "bottom",
  item: []
};
export const bootomTabBagetsliceSlice = createSlice({
  name: "bootomBagetslice",
  initialState,
  reducers: {
    setbootomBagetslice: (state, action: PayloadAction<ITopTabBaget>) => {
      state.item = action.payload.item;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setbootomBagetslice } = bootomTabBagetsliceSlice.actions;

export default bootomTabBagetsliceSlice.reducer;
