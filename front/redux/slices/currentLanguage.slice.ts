import {PayloadAction, createSlice} from '@reduxjs/toolkit';

export interface ISelectLangauge {
  name: string;
  dir: 'rtl' | 'ltr' | string;
}
const initialState: ISelectLangauge = {
  name: 'en',
  dir: 'ltr',
};
export const currentLanguageSlice = createSlice({
  name: 'currentLanguage',
  initialState,
  reducers: {
    setcurrentLanguage: (state, action: PayloadAction<ISelectLangauge>) => {
      state.name = action.payload.name;
      state.dir = action.payload.dir;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setcurrentLanguage} = currentLanguageSlice.actions;

export default currentLanguageSlice.reducer;
