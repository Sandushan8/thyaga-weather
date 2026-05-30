import axios from "axios";
import type { WeatherData } from "../types";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const CURRENT_WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";

const assertApiKey = () => {
  if (!API_KEY) {
    throw new Error(
      "Missing VITE_WEATHER_API_KEY. Add your OpenWeatherMap key to .env",
    );
  }
};

export const fetchWeatherByCityId = async (
  cityId: number,
): Promise<WeatherData> => {
  assertApiKey();

  const { data } = await axios.get<WeatherData>(CURRENT_WEATHER_URL, {
    params: {
      id: cityId,
      units: "metric",
      appid: API_KEY,
    },
  });

  return data;
};

export const fetchWeather = async (cityIds: number[]): Promise<WeatherData[]> => {
  const results = await Promise.allSettled(
    cityIds.map((id) => fetchWeatherByCityId(id)),
  );

  const weather = results
    .filter(
      (result): result is PromiseFulfilledResult<WeatherData> =>
        result.status === "fulfilled",
    )
    .map((result) => result.value);

  if (weather.length === 0) {
    const firstError = results.find(
      (result): result is PromiseRejectedResult => result.status === "rejected",
    );

    throw (
      firstError?.reason ??
      new Error("Unable to load weather data. Please try again.")
    );
  }

  return weather;
};
