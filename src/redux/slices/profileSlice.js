import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  loading: false,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    getProfileData: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { getProfileData } = profileSlice.actions;
export default profileSlice.reducer
