import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface FormInitial {
  isOpen?: boolean;
  content: React.JSX.Element | "";
  closeEnable?: boolean;
  title: string;
  descript: string;
}
const initialState: FormInitial = {
  isOpen: false,
  content: "",
  title: "",
  descript: "",
  closeEnable: true
};
export const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setFormt: (state, action: PayloadAction<FormInitial>) => {
      state.isOpen = action.payload.isOpen;
      state.content = action.payload.content;
      state.closeEnable = action.payload.closeEnable;
      state.title = action.payload.title;
      state.descript = action.payload.descript;
    },
    setClearForm(state) {
      state = initialState;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setFormt, setClearForm } = formSlice.actions;

export default formSlice.reducer;
