import cities from "../data/cities.json";
import type { Cities, CityWeather } from "../types";

export const getCityCodes = (): number[] => {
  return (cities as Cities).List.map((city: CityWeather) =>
    Number(city.CityCode),
  );
};
