import { configureStore } from "@reduxjs/toolkit";
import expenseReducer from "./features/expenseSlice";
export const store = configureStore({
    reducer: {
        expenseKey: expenseReducer,
    },
});

// ✅ Infer the `RootState` and `AppDispatch` types from the store

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
