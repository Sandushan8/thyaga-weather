import WeatherCard from "./components/WeatherCard";
import WeatherSkeleton from "./components/WeatherSkeleton";
import { useWeather } from "./hooks/useWeather";

function App() {
  const { weather, loading, error, refresh } = useWeather();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="text-left">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            Live conditions
          </p>
          <h1 className="dashboard-title">Weather Dashboard</h1>
          <p className="mt-2 max-w-xl text-[var(--text)]">
            Current weather across your tracked cities, powered by OpenWeatherMap.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          className="refresh-btn"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => void refresh()} className="retry-btn">
            Try again
          </button>
        </div>
      )}

      <section className="weather-grid">
        {loading
          ? Array.from({ length: 8 }).map((_, index) => (
              <WeatherSkeleton key={index} />
            ))
          : weather.map((city) => <WeatherCard key={city.id} city={city} />)}
      </section>
    </div>
  );
}

export default App;
