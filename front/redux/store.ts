import { configureStore } from "@reduxjs/toolkit";

import { apiSlice } from "@/config/apiSlice";
import { useDispatch } from "react-redux";
import { authSlice } from "./slices/authSlice";
import { bootomTabBagetsliceSlice } from "./slices/bootomTabBagetslice";
import { changeOilSlice } from "./slices/changeOil.slice";
import { drawerSlice } from "./slices/drawer.slice";
import { formSlice } from "./slices/Form.slice";
import { notificationSlice } from "./slices/notification.slice";
import { oneMachinShowSlice } from "./slices/oneMachinShowSlice";
import { profileSlice } from "./slices/profile.slice";
import { refreshSlice } from "./slices/refresh.slice";
import { requestFleetSlice } from "./slices/request_fleet.slice";
import { requestListSlice } from "./slices/requestList.slice";
import { selectBpxSlice } from "./slices/select_box.slice";
import { selectUserMachineSlice } from "./slices/select_machine_user";
import { topTabBagetSlice } from "./slices/topTabBagetslice";

// Middleware configuration

export const store: any = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    notification: notificationSlice.reducer,
    auth: authSlice.reducer,
    profile: profileSlice.reducer,
    form: formSlice.reducer,
    selectBox: selectBpxSlice.reducer,
    selectUserMachine: selectUserMachineSlice.reducer,
    oneMashine: oneMachinShowSlice.reducer,
    requestFleet: requestFleetSlice.reducer,
    topTabBaget: topTabBagetSlice.reducer,
    bootomBagetslice: bootomTabBagetsliceSlice.reducer,
    refreshToUpade: refreshSlice.reducer,
    requestList: requestListSlice.reducer,
    drawer: drawerSlice.reducer,
    changeOil: changeOilSlice.reducer
  },
  devTools: false,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true,
      immutableCheck: false, // Optional for performance
      serializableCheck: false
    }).concat(apiSlice.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>(); // Export a hook that can be reused to resolve types
