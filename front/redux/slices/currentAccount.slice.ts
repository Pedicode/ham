import {PayloadAction, createSlice} from '@reduxjs/toolkit';
import {accountLangauge} from '../../types/profile.type';

const initialState: accountLangauge = {
  _id: '',
  bio: '',
  ln: '',
  title: '',
};
export const currentAccountSlice = createSlice({
  name: 'currentAccount',
  initialState,
  reducers: {
    setCurrentAccount: (state, action: PayloadAction<accountLangauge>) => {
      state._id = action.payload?._id;
      state.bio = action.payload?.bio;
      state.ln = action.payload?.ln;
      state.title = action.payload?.title;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setCurrentAccount} = currentAccountSlice.actions;

export default currentAccountSlice.reducer;
