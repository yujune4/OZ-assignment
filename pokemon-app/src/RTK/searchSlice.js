import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    keyword: ""
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.keyword = action.payload;
    }
  }
});

export const { setSearchTerm } = searchSlice.actions;
export default searchSlice.reducer;