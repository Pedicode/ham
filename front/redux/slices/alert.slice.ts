import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store";

export interface IAlert {
  isOpen: boolean;
  title: string;
  description: string;
  icon: string;
  color: string;
  buttonTitle: string;
}
const initialState: IAlert = {
  isOpen: false,
  title: "",
  description: "",
  icon: "",
  color: "",
  buttonTitle: ""
};
export const alertSlice = createSlice({
  name: "alert",
  initialState,
  reducers: {
    setAlert: (state, action: PayloadAction<IAlert>) => {
      state.isOpen = action.payload.isOpen;
      state.title = action.payload.title;
      state.description = action.payload.description;
      state.icon = action.payload.icon;
      state.color = action.payload.color;
      state.buttonTitle = action.payload.buttonTitle;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setAlert } = alertSlice.actions;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export default alertSlice.reducer;
