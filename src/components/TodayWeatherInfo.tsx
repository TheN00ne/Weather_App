import React from "react";
import { IinitialState } from "../reducers/weatherReducer";
import { RootState } from "..";
import { useSelector } from "react-redux";
import { DayWeatherInfo } from "./DayWeatherInfo";

export const TodayWeatherInfo: React.FC<{ dayName: string }> = ({
  dayName,
}) => {
  const { loading, error, data }: IinitialState = useSelector(
    (state: RootState) => state
  );

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }

  if (!data) {
    return <p>Немає даних</p>;
  } else {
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

    let daysArr: number[] = [];

    for (let i = 0; i < 7; i++) {
      if (date.getDay() + i >= 7) {
        daysArr.push(date.getDay() + i - 7);
      } else {
        daysArr.push(date.getDay() + i);
      }
    }

    return (
      <div
        className={
          data.current_weather.isDay == 1
            ? "day weatherDay"
            : "night weatherDay"
        }
      >
        <h2>{dayName}</h2>
        <div>
          <p>
            {data.current_weather.isDay == 1 ? "Now is day" : "Now is night"}
          </p>
          <div className="weatherParams">
            <div className="weatherParam">
              Temperature: {data.current_weather.temperature}°C
            </div>
            <div className="weatherParam">
              Wind speed: {data.current_weather.windspeed} km/h
            </div>
            <div className="weatherParam">
              Rain: {data.hourly.rain[currentHourInWeek()]} mm
            </div>
            <div className="weatherParam">
              Snowfall: {data.hourly.snowfall[currentHourInWeek()]} cm
            </div>
          </div>
        </div>
        <div>
          <DayWeatherInfo dayNumber={date.getDay()} />
        </div>
      </div>
    );
  }
};
