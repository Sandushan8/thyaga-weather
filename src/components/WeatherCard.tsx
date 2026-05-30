import type { WeatherData } from "../types";

interface Props {
  city: WeatherData;
}

const cardThemes: Record<string, string> = {
  Clear: "from-amber-400/20 via-sky-400/10 to-indigo-500/20",
  Clouds: "from-slate-400/20 via-gray-400/10 to-slate-500/20",
  Rain: "from-blue-500/20 via-indigo-400/10 to-violet-500/20",
  Drizzle: "from-blue-400/20 via-cyan-400/10 to-blue-500/20",
  Thunderstorm: "from-violet-600/20 via-purple-500/10 to-indigo-600/20",
  Snow: "from-sky-200/30 via-blue-100/10 to-indigo-200/20",
  Mist: "from-gray-300/20 via-slate-300/10 to-gray-400/20",
  Fog: "from-gray-300/20 via-slate-300/10 to-gray-400/20",
  Haze: "from-orange-300/20 via-amber-200/10 to-yellow-300/20",
};

const getTheme = (condition: string) =>
  cardThemes[condition] ?? "from-sky-400/20 via-blue-400/10 to-indigo-400/20";

const WeatherCard = ({ city }: Props) => {
  const condition = city.weather[0];
  const theme = getTheme(condition.main);

  return (
    <article
      className={`weather-card bg-gradient-to-br ${theme} transition-transform hover:-translate-y-1 hover:shadow-lg`}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="text-left">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text-h)]">
            {city.name}
          </h2>
          {city.sys?.country && (
            <p className="mt-1 text-sm text-[var(--text)]">{city.sys.country}</p>
          )}
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
          alt={condition.description}
          className="h-16 w-16 -mr-2 -mt-2"
        />
      </header>

      <div className="mt-4 flex items-end justify-between">
        <div className="text-left">
          <p className="text-5xl font-light leading-none text-[var(--text-h)]">
            {Math.round(city.main.temp)}°
          </p>
          <p className="mt-2 capitalize text-sm text-[var(--text)]">
            {condition.description}
          </p>
        </div>
        <p className="text-sm text-[var(--text)]">
          Feels {Math.round(city.main.feels_like)}°
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 text-left text-sm">
        <div className="stat-pill">
          <dt className="text-[var(--text)]">Humidity</dt>
          <dd className="mt-1 font-medium text-[var(--text-h)]">
            {city.main.humidity}%
          </dd>
        </div>
        <div className="stat-pill">
          <dt className="text-[var(--text)]">Wind</dt>
          <dd className="mt-1 font-medium text-[var(--text-h)]">
            {city.wind.speed} m/s
          </dd>
        </div>
        <div className="stat-pill">
          <dt className="text-[var(--text)]">Low</dt>
          <dd className="mt-1 font-medium text-[var(--text-h)]">
            {Math.round(city.main.temp_min)}°
          </dd>
        </div>
        <div className="stat-pill">
          <dt className="text-[var(--text)]">High</dt>
          <dd className="mt-1 font-medium text-[var(--text-h)]">
            {Math.round(city.main.temp_max)}°
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-left text-xs text-[var(--text)]">
        Updated {new Date(city.dt * 1000).toLocaleTimeString()}
      </p>
    </article>
  );
};

export default WeatherCard;
