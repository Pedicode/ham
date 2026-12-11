import {PayloadAction, createSlice} from '@reduxjs/toolkit';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../store';

export interface IConfirm {
  isOpen: boolean;
  title: string;
  description: string;
  icon: string;
  color: string;
  buttonTitle: string;
  onPress: () => void;
  isLoading: boolean;
  children?: React.JSX.Element | '';
}
const initialState: IConfirm = {
  isOpen: false,
  title: '',
  description: '',
  icon: '',
  color: '',
  buttonTitle: '',
  onPress: () => {},
  isLoading: false,
  children: '',
};
export const confirmSlice = createSlice({
  name: 'confirm',
  initialState,
  reducers: {
    setConfirm: (state, action: PayloadAction<IConfirm>) => {
      state.isOpen = action.payload.isOpen;
      state.title = action.payload.title;
      state.description = action.payload.description;
      state.icon = action.payload.icon;
      state.color = action.payload.color;
      state.buttonTitle = action.payload.buttonTitle;
      state.onPress = action.payload.onPress;
      state.isLoading = action.payload.isLoading;
      action.payload.children
        ? (state.children = action.payload.children)
        : null;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setConfirm} = confirmSlice.actions;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export default confirmSlice.reducer;
