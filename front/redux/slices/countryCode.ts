import {PayloadAction, createSlice} from '@reduxjs/toolkit';

interface Initial {
  countryCode: string;
}
const initialState: Initial = {
  countryCode: '',
};
export const countryCodeSlice = createSlice({
  name: 'countryCode',
  initialState,
  reducers: {
    setCountryCode: (state, action: PayloadAction<Initial>) => {
      state.countryCode = action.payload.countryCode;
    },
    setClearCountryCode: state => {
      return initialState;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setCountryCode, setClearCountryCode} = countryCodeSlice.actions;

export default countryCodeSlice.reducer;
