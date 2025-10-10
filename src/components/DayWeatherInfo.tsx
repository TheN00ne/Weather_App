import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "..";
import { IinitialState } from "../reducers/weatherReducer";

export const DayWeatherInfo: React.FC<{ dayNumber: number }> = ({
  dayNumber,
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
    const getDayHours = (day: number): number[] => {
      const firstHour: number = day * 24;
      const lastHour: number = (day + 1) * 24 - 1;
      const hoursArr: number[] = [];
      for (let i = firstHour; i <= lastHour; i++) {
        hoursArr.push(i);
      }
      return hoursArr;
    };

    return (
      <div className="dayWeatherInfo">
        <div className="dayWeatherInfoColumns titleColumn">
          <div>Time:</div>
          <div>Temperature:</div>
          <div>Rain:</div>
          <div>Snowfall:</div>
        </div>
        {getDayHours(dayNumber).map((hour) => (
          <div className="dayWeatherInfoColumns infoColumn">
            <div>
              {hour % 24 < 10 ? "0" : ""}
              {hour % 24}:00 - {hour % 24 < 10 ? "0" : "    "}
              {hour % 24}:59{" "}
            </div>
            <div>{data.hourly.temperature_2m[hour]}°C </div>
            <div>{data.hourly.rain[hour]}mm </div>
            <div>{data.hourly.snowfall[hour]}cm </div>
          </div>
        ))}
      </div>
    );
  }
};
