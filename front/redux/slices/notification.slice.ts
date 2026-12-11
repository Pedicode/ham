import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store";

export interface INotification {
  isOpen: boolean;
  title: string;
  description: string;
  icon: string;
  color: string;
  buttonTitle: string;
}
const initialState: INotification = {
  isOpen: false,
  title: "",
  description: "",
  icon: "",
  color: "",
  buttonTitle: ""
};
export const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    setNotification: (state, action: PayloadAction<INotification>) => {
      state.isOpen = action.payload.isOpen;
      state.title = action.payload.title;
      state.description = action.payload.description;
      state.icon = action.payload.icon;
      state.color = action.payload.color;
      state.buttonTitle = action.payload.buttonTitle;
    },
    setClearNotification: (state) => {
      state.isOpen = false;
      state.title = "";
      state.description = "";
      state.icon = "";
      state.color = "";
      state.buttonTitle = "";
    }
  }
});

// Action creators are generated for each case reducer function
export const { setNotification, setClearNotification } =
  notificationSlice.actions;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export default notificationSlice.reducer;
