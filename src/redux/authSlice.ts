import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loginData: null,
  isLogged: false,
};

const authSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    login: (state, action) => {
      state.loginData = action.payload;
      state.isLogged = true;
    },
    logOut: (state) => {
      state.loginData = null;
      state.isLogged = false;
    },
  },
});

export const { login, logOut } = authSlice.actions;
export default authSlice.reducer;
