import { configureStore } from "@reduxjs/toolkit";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import weatherReducer from "./reducers/weatherReducer";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

const store = configureStore({
  reducer: weatherReducer,
});

root.render(
  <Provider store={store}>
    <div>Project</div>
  </Provider>
);
