import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface drawerInitial {
  isOpen?: boolean;
  content: React.JSX.Element | "";
}
const initialState: drawerInitial = {
  isOpen: false,
  content: ""
};
export const drawerSlice = createSlice({
  name: "drawer",
  initialState,
  reducers: {
    setDrawert: (state, action: PayloadAction<drawerInitial>) => {
      state.isOpen = action.payload.isOpen;
      state.content = action.payload.content;
    },
    setClearDrawer(state) {
      state = initialState;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setDrawert, setClearDrawer } = drawerSlice.actions;

export default drawerSlice.reducer;
