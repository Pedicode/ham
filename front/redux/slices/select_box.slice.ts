import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface FormInitial {
  content: React.JSX.Element | "";
  title: string;
  descript: string;
}
const initialState: FormInitial = {
  content: "",
  title: "",
  descript: ""
};
export const selectBpxSlice = createSlice({
  name: "selectBox",
  initialState,
  reducers: {
    setSelectBox: (state, action: PayloadAction<FormInitial>) => {
      state.content = action.payload.content;
      state.title = action.payload.title;
      state.descript = action.payload.descript;
    },
    setClearSelectBox(state, initialState) {
      state = initialState.payload;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setSelectBox, setClearSelectBox } = selectBpxSlice.actions;

export default selectBpxSlice.reducer;
