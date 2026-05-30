# Weather Dashboard

A React weather dashboard that shows live conditions for cities defined in `src/data/cities.json`, powered by the [OpenWeatherMap Current Weather API](https://openweathermap.org/current).

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- An [OpenWeatherMap](https://openweathermap.org/) account with a free API key

## Initial setup

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd weather-app
npm install
```

### 2. Get an OpenWeatherMap API key

1. Sign up at [openweathermap.org](https://home.openweathermap.org/users/sign_up).
2. Open [My API keys](https://home.openweathermap.org/api_keys).
3. Copy your default API key (new keys can take a few hours to activate).

This app uses the free **Current Weather Data** API. No paid subscription is required.

### 3. Configure environment variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and set your key:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

> **Note:** Vite only exposes variables prefixed with `VITE_` to the client. Do not commit your `.env` file.

### 4. Start the development server

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Available scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR  |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Serve the production build locally  |
| `npm run lint`    | Run ESLint                          |

## Docker

Build and run the production preview server:

```bash
docker build -t weather-app .
docker run -p 4173:4173 weather-app
```

The app is served at `http://localhost:4173`.

> For Docker, pass the API key at build time so Vite can embed it, or mount a `.env` file before running `npm run build` in your own image workflow.

## Project structure

```
src/
├── api/weatherApi.ts      # OpenWeatherMap API calls
├── components/            # UI components (cards, skeletons)
├── data/cities.json       # Cities to display on the dashboard
├── hooks/useWeather.ts    # Weather data fetching hook
├── types/                 # TypeScript types
└── utils/cityExtractor.ts # Reads city IDs from cities.json
```

## Troubleshooting

| Issue                            | Fix                                                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `Invalid API key`                | Wait a few minutes after creating the key, or generate a new one in your OpenWeatherMap account.               |
| `Missing VITE_WEATHER_API_KEY`   | Ensure `.env` exists and the variable name is spelled correctly. Restart the dev server after changing `.env`. |
| Empty dashboard / network errors | Check your internet connection and that the API key is active on the free tier.                                |

## API note

The deprecated OpenWeatherMap **Group** endpoint is not used. Each city is fetched individually via:

```
GET https://api.openweathermap.org/data/2.5/weather?id={cityId}&units=metric&appid={API_KEY}
```

OpenWeatherMap’s newer **One Call 3.0 / 4.0** APIs require a separate [One Call by Call](https://openweathermap.org/price) subscription and are not needed for this app.
