type WeatherStatus = "Clouds" | "Clear" | "Rain" | "Mist";

export interface CityWeather {
  CityCode: string;
  CityName: string;
  Temp: string;
  Status: WeatherStatus;
}

export interface Cities {
  List: CityWeather[];
}

export interface WeatherData {
  id: number;
  name: string;

  coord: {
    lon: number;
    lat: number;
  };

  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
    temp_min: number;
    temp_max: number;
  };

  weather: {
    main: string;
    description: string;
    icon: string;
  }[];

  wind: {
    speed: number;
  };

  dt: number;
  sys?: {
    country?: string;
  };
}
