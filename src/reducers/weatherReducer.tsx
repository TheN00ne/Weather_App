import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentWeather: "Clean",
};

const weatherReducer = createSlice({
  name: "weatherReducer",
  initialState: initialState,
  reducers: {
    getWeather: (state, action) => {
      state.currentWeather = action.payload;
    },
  },
});

export default weatherReducer.reducer;
export const { getWeather } = weatherReducer.actions;
