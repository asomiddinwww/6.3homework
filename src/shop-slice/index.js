import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    korzinkaData: []
};

export const shopSlice = createSlice({
    name: "todoSilce",
    initialState,

    reducers: {
        getData(state, { payload }) {
            state.korzinkaData = [...state.korzinkaData, payload]
        }
    }
})

export const { getData } = shopSlice.actions;

export default shopSlice.reducer;