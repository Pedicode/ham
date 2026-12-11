import { IChangeOilRecord } from "@/interface/technecian";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IChangeOilRecord = {
  _id: "",
  createdAt: "",
  operationCount: 0,
  operations: [],
  pelack: [],
  latestOperationDate: ""
};
export const changeOilSlice = createSlice({
  name: "changeOil",
  initialState,
  reducers: {
    setChangeOil: (state, action: PayloadAction<IChangeOilRecord>) => {
      state._id = action.payload._id;
      state.createdAt = action.payload.createdAt;
      state.operationCount = action.payload.operationCount;
      state.operations = action.payload.operations;
      state.pelack = action.payload.pelack;
      state.latestOperationDate = action.payload.latestOperationDate;
    },
    setClearChangeOil: (state) => {
      return initialState;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setChangeOil, setClearChangeOil } = changeOilSlice.actions;

export default changeOilSlice.reducer;
