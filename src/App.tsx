import React, { useState, useEffect, useCallback } from 'react';
import { WeatherData, GeoCity, PlanningTip } from './types/weather';
import { formatDayName, generatePlanningTips } from './utils/weatherUtils';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastList } from './components/ForecastList';
import { RecommendationsPanel } from './components/RecommendationsPanel';
import {
  CloudSun,
  RefreshCw,
  AlertCircle,
  Clock,
  Sparkles,
  Layers,
  Thermometer,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  const fetchWeather = useCallback(async (cityName: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Step 1: Open-Meteo Geocoding API
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cityName
        )}&count=5`
      );

      if (!geoRes.ok) {
        throw new Error('Geocoding service unavailable. Please try again.');
      }

      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(
          `City "${cityName}" not found. Please verify spelling or search for another location.`
        );
      }

      const topResult = geoData.results[0];
      const cityInfo: GeoCity = {
        id: topResult.id,
        name: topResult.name,
        latitude: topResult.latitude,
        longitude: topResult.longitude,
        country: topResult.country,
        admin1: topResult.admin1,
        country_code: topResult.country_code,
      };

      // Step 2: Open-Meteo Weather Forecast API
      const forecastRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${cityInfo.latitude}&longitude=${cityInfo.longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto`
      );

      if (!forecastRes.ok) {
        throw new Error('Weather forecast service failed to respond.');
      }

      const forecastData = await forecastRes.json();

      if (!forecastData.current_weather || !forecastData.daily) {
        throw new Error('Invalid weather data structure returned.');
      }

      const dailyTimes: string[] = forecastData.daily.time || [];
      const dailyMaxTemps: number[] = forecastData.daily.temperature_2m_max || [];
      const dailyMinTemps: number[] = forecastData.daily.temperature_2m_min || [];
      const dailyPrecip: number[] = forecastData.daily.precipitation_sum || [];
      const dailyCodes: number[] = forecastData.daily.weathercode || [];

      const formattedDaily = dailyTimes.map((dateStr, idx) => ({
        date: dateStr,
        dayName: formatDayName(dateStr, idx),
        maxTemp: dailyMaxTemps[idx] ?? 20,
        minTemp: dailyMinTemps[idx] ?? 12,
        precipitation: dailyPrecip[idx] ?? 0,
        weathercode: dailyCodes[idx] ?? 0,
        isToday: idx === 0,
      }));

      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setWeatherData({
        city: cityInfo,
        current: forecastData.current_weather,
        daily: formattedDaily,
        updatedAt: nowTime,
      });

      setLastUpdated(`Updated at ${nowTime}`);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred while loading weather data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load default city
  useEffect(() => {
    fetchWeather('San Francisco');
  }, [fetchWeather]);

  // Generate recommendations
  let planningTips: PlanningTip[] = [];
  if (weatherData) {
    const { current, daily } = weatherData;
    const today = daily[0] || { maxTemp: current.temperature, minTemp: current.temperature, precipitation: 0 };
    planningTips = generatePlanningTips(
      current.temperature,
      current.windspeed,
      today.maxTemp,
      today.minTemp,
      today.precipitation,
      current.weathercode
    );
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 font-sans text-slate-900 flex flex-col justify-between selection:bg-sky-100 selection:text-sky-900">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Branding Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-md shadow-sky-200">
              <CloudSun className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Skywise
                <span className="font-light text-slate-400 font-mono text-sm ml-1">
                  .intel
                </span>
              </span>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                Weather Intelligence Unit
              </p>
            </div>
          </div>

          {/* Search Bar Component */}
          <div className="w-full md:w-auto flex-1 max-w-lg px-0 md:px-4">
            <SearchBar
              onSearch={fetchWeather}
              isLoading={isLoading}
              currentCityName={weatherData?.city.name}
            />
          </div>

          {/* Settings & Status Bar */}
          <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
            {/* Unit Toggle */}
            <div className="bg-slate-100 p-0.5 rounded-full flex items-center border border-slate-200/80">
              <button
                type="button"
                onClick={() => setUnit('metric')}
                className={`px-3 py-1 rounded-full transition-all text-xs font-bold cursor-pointer ${
                  unit === 'metric'
                    ? 'bg-white text-sky-600 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                °C, km/h
              </button>
              <button
                type="button"
                onClick={() => setUnit('imperial')}
                className={`px-3 py-1 rounded-full transition-all text-xs font-bold cursor-pointer ${
                  unit === 'imperial'
                    ? 'bg-white text-sky-600 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                °F, mph
              </button>
            </div>

            <div className="hidden sm:block w-px h-4 bg-slate-200" />

            {/* Refresh Button & Timestamp */}
            <button
              type="button"
              onClick={() => weatherData && fetchWeather(weatherData.city.name)}
              disabled={isLoading}
              title="Refresh weather data"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-sky-500' : ''}`} />
              <span className="text-[11px] font-medium">{lastUpdated}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1">
        {/* Error Notification Alert */}
        {error && (
          <div className="mb-6 bg-rose-50 border border-rose-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs animate-in fade-in slide-in-from-top-2">
            <div className="flex items-start gap-3 flex-1">
              <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-rose-900">City Not Found</h4>
                <p className="text-xs text-rose-700 mt-0.5">{error}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-xs text-slate-500 font-medium hidden md:inline">Try:</span>
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  fetchWeather('San Francisco');
                }}
                className="px-2.5 py-1 bg-white hover:bg-rose-100/80 text-rose-800 border border-rose-200 text-xs font-medium rounded-lg transition-colors cursor-pointer"
              >
                San Francisco
              </button>
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  fetchWeather('London');
                }}
                className="px-2.5 py-1 bg-white hover:bg-rose-100/80 text-rose-800 border border-rose-200 text-xs font-medium rounded-lg transition-colors cursor-pointer"
              >
                London
              </button>
              <button
                type="button"
                onClick={() => setError(null)}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && !weatherData && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
            <div className="lg:col-span-5 bg-white rounded-3xl p-8 h-[420px] border border-slate-200 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-4 bg-slate-200 rounded-full w-28" />
                <div className="h-8 bg-slate-200 rounded-xl w-48" />
                <div className="h-4 bg-slate-200 rounded-full w-36" />
              </div>
              <div className="h-24 bg-slate-200 rounded-2xl w-full my-6" />
              <div className="grid grid-cols-2 gap-4">
                <div className="h-16 bg-slate-200 rounded-2xl" />
                <div className="h-16 bg-slate-200 rounded-2xl" />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-white rounded-3xl p-6 h-36 border border-slate-200" />
              <div className="bg-white rounded-3xl p-6 h-[260px] border border-slate-200" />
            </div>
          </div>
        )}

        {/* Loaded Content Grid */}
        {weatherData && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Current Weather Focus (5 cols) */}
            <section className="lg:col-span-5 flex flex-col">
              <CurrentWeatherCard data={weatherData} unit={unit} />
            </section>

            {/* Right Column: Recommendations & 7-Day Forecast (7 cols) */}
            <section className="lg:col-span-7 flex flex-col gap-6 justify-between">
              {/* Recommendations Panel */}
              <RecommendationsPanel tips={planningTips} />

              {/* 7-Day Forecast Grid */}
              <div className="flex-1">
                <ForecastList forecast={weatherData.daily} unit={unit} />
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Footer Detail */}
      <footer className="bg-white border-t border-slate-200 py-4 px-4 sm:px-8 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-600">Skywise Weather Intelligence</span>
            <span>·</span>
            <span>Data provided by Open-Meteo (Free & Keyless)</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> API Status: Healthy
            </span>
            <span>·</span>
            <span>°C / °F Standard</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
