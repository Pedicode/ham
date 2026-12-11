import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface ITopTabBaget {
  item: { index: number; count: number }[];
}
const initialState: ITopTabBaget = {
  item: []
};
export const topTabBagetSlice = createSlice({
  name: "topTabBaget",
  initialState,
  reducers: {
    setTopTabBaget: (state, action: PayloadAction<ITopTabBaget>) => {
      state.item = action.payload.item;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setTopTabBaget } = topTabBagetSlice.actions;

export default topTabBagetSlice.reducer;
