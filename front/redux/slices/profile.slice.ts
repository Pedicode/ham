import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface TResponseProfile {
  _id: string;
  name: string;
  imageprofile?: string;
  workshop?: string;
  logo?: string;

  uid: {
    _id: string;
    username: string;
    name: string;
    mobile?: string;
    role?: string;
  };
}

const initialState: TResponseProfile = {
  _id: "",
  name: "",
  imageprofile: "",
  logo: "",
  workshop: "",

  uid: {
    _id: "",
    username: "",
    name: "",
    mobile: "",
    role: ""
  }
};

export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<TResponseProfile>) => {
      state._id = action.payload._id;
      state.name = action.payload.name;
      state.imageprofile = action.payload.imageprofile;
      state.uid = action.payload.uid;

      if (action.payload.logo || action.payload.workshop) {
        state.workshop = action.payload.workshop;
        state.logo = action.payload.logo;
      }
    },
    // ریست state به مقدار اولیه
    resetProfile: () => initialState
  }
});

// Action creators are generated for each reducer function
export const { setProfile, resetProfile } = profileSlice.actions;

export default profileSlice.reducer;
