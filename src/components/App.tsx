import React from "react";
import { useEffect } from "react";
import { getFetchWeather, IinitialState } from "../reducers/weatherReducer";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "..";
import { useDispatch } from "react-redux";
import { TodayWeatherInfo } from "./TodayWeatherInfo";
import { DayWeatherInfo } from "./DayWeatherInfo";

export const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getFetchWeather({ lat: 49.84, lon: 24.03 }));
  }, [dispatch]);

  const { data, loading, error }: IinitialState = useSelector(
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

    let daysArr: number[] = [];

    for (let i = 0; i < 7; i++) {
      if (date.getDay() + i >= 7) {
        daysArr.push(date.getDay() + i - 7);
      } else {
        daysArr.push(date.getDay() + i);
      }
    }

    enum Days {
      Sunday = 0,
      Monday = 1,
      Tuesday = 2,
      Wednesday = 3,
      Thursday = 4,
      Friday = 5,
      Saturday = 6,
    }

    return (
      <div>
        {daysArr.map((dayNumber) =>
          dayNumber == date.getDay() ? (
            <TodayWeatherInfo dayName={Days[dayNumber]} />
          ) : (
            <div className="weatherDay">
              <h2>{Days[dayNumber]}</h2>
              <DayWeatherInfo dayNumber={dayNumber} />
            </div>
          )
        )}
      </div>
    );
  }
};
