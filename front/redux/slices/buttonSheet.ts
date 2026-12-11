import {PayloadAction, createSlice} from '@reduxjs/toolkit';

interface Initial {
  isOpen: boolean;
  content: React.JSX.Element | '';
}
const initialState: Initial = {
  isOpen: false,
  content: '',
};
export const buttonSheetSlice = createSlice({
  name: 'buttonSheet',
  initialState,
  reducers: {
    setButtonSheet: (state, action: PayloadAction<Initial>) => {
      state.isOpen = action.payload.isOpen;
      state.content = action.payload.content;
    },
    setCloseButtonSheet: state => {
      return initialState;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setButtonSheet, setCloseButtonSheet} = buttonSheetSlice.actions;

export default buttonSheetSlice.reducer;
