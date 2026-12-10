import { createSlice } from "@reduxjs/toolkit";

const configurationSlice = createSlice({
  name: "configuration",

  initialState: {
    currentConfiguration: null,
  },

  reducers: {
    setCurrentConfiguration: (state, action) => {
      state.currentConfiguration = {
        billing: "Monthly",
        quantity: 1,
        ...action.payload,
      };
    },

    updateConfiguration: (state, action) => {
      if (!state.currentConfiguration) return;

      state.currentConfiguration = {
        ...state.currentConfiguration,
        ...action.payload,
      };
    },

    clearCurrentConfiguration: (state) => {
      state.currentConfiguration = null;
    },
  },
});

export const {
  setCurrentConfiguration,
  updateConfiguration,
  clearCurrentConfiguration,
} = configurationSlice.actions;

export default configurationSlice.reducer;