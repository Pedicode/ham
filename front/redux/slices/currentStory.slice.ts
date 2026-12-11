import {PayloadAction, createSlice} from '@reduxjs/toolkit';
import {TAccount, TStory} from '../../types/story.type';

export interface ISelectLangauge {
  item: TStory;
  account: TAccount;
}
const initialState: ISelectLangauge = {
  item: {} as TStory,
  account: {} as TAccount,
};
export const currentStorySlice = createSlice({
  name: 'currentStory',
  initialState,
  reducers: {
    setCurrentStory: (state, action: PayloadAction<ISelectLangauge>) => {
      state.item = action.payload.item;
      state.account = action.payload.account;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setCurrentStory} = currentStorySlice.actions;

export default currentStorySlice.reducer;
