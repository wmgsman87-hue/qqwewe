import { createSlice } from "@reduxjs/toolkit";

const couterSlice = createSlice({
 name: 'counter',
 initialState : {value: 0},
 reducers: {
  increment: (state) => {
    state.value += 1;
 },
   decrement: (state) => {
    state.value -= 1;
 },
 amount: (state, action) => {
  state.value += action.payload;
   }
  }
});

export const { increment, decrement, amount} = couterSlice.actions;

export default couterSlice.reducer;