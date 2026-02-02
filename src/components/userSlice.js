import { createSlice} from '@reduxjs/toolkit';

const userSlice = createSlice({
name: 'user',
initialState: {userNum : 0},
reducers: {
  changeUser: (state, action) => {
   state.userNum = action.payload;
  },
}
});

export const { changeUser } = userSlice.actions;

export default userSlice.reducer;