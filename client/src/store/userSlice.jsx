// userSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  editingId: null,
};

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.list = action.payload;
    },
    startEdit: (state, action) => {
      state.editingId = action.payload;
    },
    clearEdit: (state) => {
      state.editingId = null;
    },
  },
});

export const { setUsers, startEdit, clearEdit } = userSlice.actions;
export default userSlice.reducer;
