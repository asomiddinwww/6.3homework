import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    data: []
};

export const todoSlice = createSlice({
    name: "todoSilce",
    initialState,

    reducers: {
        getData(state, { payload }) {
            state.data = [...state.data, payload]
        }
    }
})

export const { getData } = todoSlice.actions;

export default todoSlice.reducer;