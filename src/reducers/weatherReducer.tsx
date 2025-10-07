import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface IinitialState {
  loading: boolean;
  error: null | undefined | string;
  data: any;
}

const initialState: IinitialState = {
  loading: false,
  error: null,
  data: null,
};

export const getFetchWeather = createAsyncThunk(
  "weatherFetch",
  async ({ lat, lon }: { lat: number; lon: number }) => {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,rain,snowfall&current_weather=true&timezone=Europe%2FKyiv`
    );
    if (!res.ok) throw new Error("Weather fetch failed");
    const data = await res.json();
    return data;
  }
);

const weatherReducer = createSlice({
  name: "weatherReducer",
  initialState: initialState,
  reducers: {
    getWeather: (state, action) => {
      state = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.data = action.payload;
      })
      .addCase(getFetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default weatherReducer.reducer;
export const { getWeather } = weatherReducer.actions;
