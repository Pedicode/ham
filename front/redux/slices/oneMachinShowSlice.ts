import { IResiveMachine } from "@/interface/machine";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IResiveMachine = {
  _id: "",
  machineID: {
    typeMachein: "",
    type: "",
    description: "",
    model: "",
    image: ""
  },
  pelack: [],
  owner: false,
  fleetmanager: {
    workshop: ""
  },
  kilometers: {
    _id: "",
    createdAt: "",
    kilometer: 0,
    updateAt: ""
  }
};
export const oneMachinShowSlice = createSlice({
  name: "oneMashine",
  initialState,
  reducers: {
    setOneMashine: (state, action: PayloadAction<IResiveMachine>) => {
      state._id = action.payload._id;
      state.machineID = action.payload.machineID;
      state.pelack = action.payload.pelack;
      state.owner = action.payload.owner;
      state.fleetmanager = action.payload.fleetmanager;
      state.kilometers = action.payload.kilometers;
    }
  }
});

// Action creators are generated for each case reducer function
export const { setOneMashine } = oneMachinShowSlice.actions;

export default oneMachinShowSlice.reducer;
