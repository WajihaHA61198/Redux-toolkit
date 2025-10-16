import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/Todo/todoSlice";
import { composeWithDevTools } from "@redux-devtools/extension";

export const store = configureStore({
  reducer: todoReducer,
  devTools: composeWithDevTools({
    trace: true,
    traceLimit: 25,
  }),
});
