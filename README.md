# Skywise Weather Intelligence App

A modern, minimalist weather dashboard built with React 19, TypeScript, Vite, and Tailwind CSS. The app provides current weather conditions, a 7-day detailed forecast, and intelligent rule-based planning recommendations using free, keyless Open-Meteo APIs.

---

## 🌟 Core Features

- **City Search & Geocoding**: Search for any city worldwide using the Open-Meteo Geocoding API with error handling and quick-select presets.
- **Current Weather Conditions**: Real-time temperature, wind speed, precipitation, and readable condition descriptions paired with weather icons.
- **7-Day Forecast Outlook**: Horizontal day-by-day forecast cards showing high/low temperature ranges and precipitation levels.
- **Smart Planning Recommendations**: Automatically generated activity, apparel, and safety tips based on current and upcoming weather rules.
- **Metric / Imperial Unit Toggle**: Instantly switch between `°C, km/h` and `°F, mph`.
- **Clean Minimalism Aesthetic**: Modern typography, responsive layouts, and soft weather-inspired accent colors.

---

## 🛠️ Tech Stack & API Integration

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React icons
- **APIs** *(Free & Keyless)*:
  - **Geocoding**: `https://geocoding-api.open-meteo.com/v1/search?name={city}&count=5`
  - **Forecast**: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto`

---

## 💻 Local Run Instructions (Ubuntu / WSL / macOS / Windows)

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20 LTS recommended)
- **npm**: v9.0.0 or higher

### 1. Installation
Clone or unzip the project folder and navigate to the project root:

```bash
cd weather-intelligence-app
npm install
```

### 2. Development Mode
Start the local Vite development server:

```bash
npm run dev
```

Open your browser at [http://localhost:3000](http://localhost:3000).

### 3. Production Build & Local Preview
To compile TypeScript and bundle the static application assets:

```bash
npm run build
```

The production output will be generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## 🐳 Docker Run Instructions

The project includes a multi-stage `Dockerfile` with Node.js 20 Alpine for building static assets and Nginx Alpine for serving them on port 80.

### Prerequisites
- **Docker Engine** / **Docker Desktop** installed and running.

### 1. Build the Docker Image
From the project root directory, execute:

```bash
docker build -t weather-intelligence-app .
```

### 2. Run the Docker Container
Launch the container in detached mode mapping port `8080` on your host machine to port `80` inside the container:

```bash
docker run -d -p 8080:80 --name weather-app weather-intelligence-app
```

### 3. Access the Application
Open your browser and navigate to:

```text
http://localhost:8080
```

### 4. Stop & Remove Container
When finished, stop and clean up the container:

```bash
docker stop weather-app
docker rm weather-app
```

---

## 📂 Project Structure

```text
.
├── Dockerfile                  # Multi-stage production Docker build
├── .dockerignore               # Files excluded from Docker context
├── README.md                   # Project documentation & run instructions
├── package.json                # NPM scripts and dependencies
├── index.html                  # HTML template entry point
├── src/
│   ├── App.tsx                 # Main application state & dashboard layout
│   ├── main.tsx                # React root element mounting
│   ├── index.css               # Global CSS & Tailwind CSS import
│   ├── types/
│   │   └── weather.ts          # TypeScript interfaces for city, weather, and tips
│   ├── utils/
│   │   └── weatherUtils.ts     # Open-Meteo code mappers & rule engine
│   └── components/
│       ├── SearchBar.tsx       # City search bar with quick-select pills
│       ├── CurrentWeatherCard.tsx # Detailed current weather status card
│       ├── ForecastList.tsx    # 7-day forecast grid with detail view
│       └── RecommendationsPanel.tsx # Smart planning recommendations panel
└── vite.config.ts              # Vite bundling configuration
```

---

## 💡 Troubleshooting & Notes

- **City Not Found Error**: If a query returns no matching location, a user-friendly alert appears with quick reset options for San Francisco or London.
- **No API Key Required**: Open-Meteo APIs require no registration or API keys.
- **WSL / Ubuntu Users**: Ensure port `3000` (for npm dev) or port `8080` (for Docker) is open and not blocked by local firewalls.
