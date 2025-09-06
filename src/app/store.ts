import { configureStore } from "@reduxjs/toolkit";
import jobsReducer from "../presentation/features/jobs/jobsSlice";
import applyReducer from "../presentation/features/apply/applySlice";
import { buildServices } from "./services";

const services = buildServices();

export const store = configureStore({
  reducer: {
    jobs: jobsReducer,
    apply: applyReducer,
  },
  middleware: (getDefault) => getDefault({ thunk: { extraArgument: services } }),
  devTools: process.env.NODE_ENV !== "production",
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type ThunkExtra = typeof services;
