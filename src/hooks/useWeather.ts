import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { fetchWeather } from "../api/weatherApi";
import type { WeatherData } from "../types";
import { getCityCodes } from "../utils/cityExtractor";

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (typeof message === "string") return message;
  }

  if (error instanceof Error) return error.message;

  return "Something went wrong while loading weather data.";
};

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadWeather = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const cityCodes = getCityCodes();
      const data = await fetchWeather(cityCodes);
      setWeather(data);
    } catch (err) {
      setError(getErrorMessage(err));
      setWeather([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWeather();
  }, [loadWeather]);

  return {
    weather,
    loading,
    error,
    refresh: loadWeather,
  };
};
