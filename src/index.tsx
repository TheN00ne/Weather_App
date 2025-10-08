import { configureStore } from "@reduxjs/toolkit";
import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import weatherReducer, { getFetchWeather } from "./reducers/weatherReducer";
import { Provider, useDispatch, useSelector } from "react-redux";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

const store = configureStore({
  reducer: weatherReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector((state: RootState) => state);

  useEffect(() => {
    dispatch(getFetchWeather({ lat: 49.84, lon: 24.03 }));
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }

  if (!data) {
    return <p>Немає даних</p>;
  }

  const date = new Date();

  const currentHourInWeek = (): number => {
    let currentDay = date.getDay();
    let currentHour = date.getHours();

    if (date.getDay() == 0) {
      currentDay = 6;
    } else {
      currentDay = date.getDay() - 1;
    }

    return currentDay * 24 + currentHour;
  };

  const getDayHours = (day: number): number[] => {
    const firstHour: number = day * 24;
    const lastHour: number = (day + 1) * 24 - 1;
    const hoursArr: number[] = [];
    for (let i = firstHour; i <= lastHour; i++) {
      hoursArr.push(i);
    }
    return hoursArr;
  };

  const getDay = (): string => {
    return date.getDay() == 0
      ? "Sunday"
      : date.getDay() == 1
      ? "Monday"
      : date.getDay() == 2
      ? "Tuesday"
      : date.getDay() == 3
      ? "Wednesday"
      : date.getDay() == 4
      ? "Thursday"
      : date.getDay() == 5
      ? "Friday"
      : date.getDay() == 6
      ? "Saturday"
      : "";
  };

  return (
    <div>
      <div>
        {data.current_weather.isDay == 1 ? "Now is day" : "Now is night"}
      </div>
      <div>Temperature: {data.current_weather.temperature}°C</div>
      <div>Wind speed: {data.current_weather.windspeed} km/h</div>
      <div>Rain: {data.hourly.rain[currentHourInWeek()]} mm</div>
      <div>Snowfall: {data.hourly.snowfall[currentHourInWeek()]} cm</div>
      <hr />
      <div>
        <div>
          <h2>{getDay()}</h2>
          {getDayHours(date.getDay()).map((hour) => (
            <div>
              <span>{hour % 24} </span>
              <span>{data.hourly.temperature_2m[hour]}°C </span>
              <span>{data.hourly.rain[hour]}mm </span>
              <span>{data.hourly.snowfall[hour]}cm </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
