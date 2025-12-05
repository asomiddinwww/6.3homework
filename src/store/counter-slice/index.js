import { createSlice } from "@reduxjs/toolkit";

const saved = localStorage.getItem('counter')


const initialState = {
    counter: saved ? JSON.parse(saved) : 0,
}

const counterSlice = createSlice({
    name: "counterSlice",

    initialState,


    reducers: {
        increment(state, { payload }) {
            state.counter = state.counter + 1;
            localStorage.setItem("counter", JSON.stringify(state.counter))
        },
        decrement(state) {
            if (state.counter > 0) {
                state.counter -= 1;
                localStorage.setItem("counter", JSON.stringify(state.counter))
            }
        }
    }
})



export const { increment, decrement } = counterSlice.actions;

export default counterSlice.reducer;