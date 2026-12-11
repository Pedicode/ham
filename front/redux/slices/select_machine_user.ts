import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface ISelectMachineUser {
  name: string;
  id: string;
  image: string;
}
const initialState: ISelectMachineUser = {
  name: "",
  id: "",
  image: ""
};
export const selectUserMachineSlice = createSlice({
  name: "selectUserMachine",
  initialState,
  reducers: {
    setSelectUserMachine: (
      state,
      action: PayloadAction<ISelectMachineUser>
    ) => {
      state.name = action.payload.name;
      state.id = action.payload.id;
      state.image = action.payload.image;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setSelectUserMachine } = selectUserMachineSlice.actions;

export default selectUserMachineSlice.reducer;
