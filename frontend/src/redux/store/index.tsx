import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import rootReducer from "../../features/reducer";
import devoteeReducer from '../../features/devoteeReducer'
import countryReducer from '../../features/countryReducer'
import userReducer from '../../features/userReducer'
import counterReducer  from '../../features/counter';

export const store = configureStore({
  reducer: {
    devotees:devoteeReducer,
    countries:countryReducer,
    user:userReducer,
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof rootReducer>;

export const useAppDispatch = useDispatch as () => typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const server = "http://localhost:5000/api/";
