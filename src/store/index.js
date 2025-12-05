import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "./todo-slice";
import shopSlice from "../shop-slice";

export const store = configureStore({
    reducer: {
        todoSlice,
        shopSlice
    },
})