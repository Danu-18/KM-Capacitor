import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedChild: null, 
};

const parentSlice = createSlice({
  name: "parentSlice",
  initialState,
  reducers: {
    setSelectedChild: (state, action) => {
      state.selectedChild = action.payload;
    },
  },
});

export const { setSelectedChild } = parentSlice.actions;
export default parentSlice.reducer;