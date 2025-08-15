// src/slices/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  email: null,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action) {
      const payload = action.payload ?? {};
      state.isAuthenticated = true;
      state.email = payload.email ?? null;
      state.user = payload;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.email = null;
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

// (opcional) seletores
export const selectIsAuthenticated = (s) => !!s.auth?.isAuthenticated;
export const selectUser = (s) => s.auth?.user;

export default authSlice.reducer;
