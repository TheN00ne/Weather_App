import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import ReactDOM from "react-dom/client";
import weatherReducer from "./reducers/weatherReducer";
import { Provider } from "react-redux";
import { App } from "./components/App";
import "./styles/DayWeatherInfo.scss";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

const store = configureStore({
  reducer: weatherReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
