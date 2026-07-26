import React from 'react';
import { WeatherData } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherUtils';
import { Wind, Droplets, MapPin, Navigation, Calendar } from 'lucide-react';

interface CurrentWeatherCardProps {
  data: WeatherData;
  unit: 'metric' | 'imperial';
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ data, unit }) => {
  const { city, current, daily } = data;
  const weatherInfo = getWeatherInfo(current.weathercode);

  const isMetric = unit === 'metric';
  const tempDisplay = isMetric
    ? Math.round(current.temperature)
    : Math.round((current.temperature * 9) / 5 + 32);
  const tempUnit = isMetric ? '°C' : '°F';

  const windDisplay = isMetric
    ? current.windspeed.toFixed(1)
    : (current.windspeed * 0.621371).toFixed(1);
  const windUnit = isMetric ? 'km/h' : 'mph';

  const todayForecast = daily[0] || {
    maxTemp: current.temperature + 3,
    minTemp: current.temperature - 4,
    precipitation: 0,
  };

  const todayMax = isMetric
    ? Math.round(todayForecast.maxTemp)
    : Math.round((todayForecast.maxTemp * 9) / 5 + 32);

  const todayMin = isMetric
    ? Math.round(todayForecast.minTemp)
    : Math.round((todayForecast.minTemp * 9) / 5 + 32);

  return (
    <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group hover:border-sky-200 transition-all duration-300">
      {/* Decorative subtle background gradient blur */}
      <div className="absolute -right-12 -top-12 w-48 h-48 bg-sky-100/50 rounded-full blur-2xl pointer-events-none group-hover:bg-sky-200/40 transition-all duration-500" />

      <div>
        {/* Header Label */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-100/80 rounded-full">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-sky-700 text-[11px] font-bold uppercase tracking-wider">
              Current Condition
            </span>
          </div>
          <span className="text-slate-400 text-xs font-mono flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' })}
          </span>
        </div>

        {/* City and Location Info */}
        <div className="mt-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight flex items-baseline gap-2">
            <span>{city.name}</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium flex items-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" />
            <span>
              {[city.admin1, city.country].filter(Boolean).join(', ')}
            </span>
          </p>
        </div>
      </div>

      {/* Temperature & Weather Main Display */}
      <div className="flex items-center justify-between py-6 my-2 border-y border-slate-100">
        <div className="flex items-baseline">
          <span className="text-[80px] sm:text-[96px] font-extralight leading-none tracking-tighter text-slate-900 font-sans">
            {tempDisplay}
          </span>
          <span className="text-3xl sm:text-4xl font-light text-slate-400 ml-1 align-top">
            {tempUnit}
          </span>
        </div>

        <div className="flex flex-col items-end gap-1 text-right">
          <div className="text-5xl sm:text-6xl drop-shadow-xs transition-transform duration-300 group-hover:scale-105">
            {weatherInfo.emoji}
          </div>
          <span className="font-semibold text-slate-700 text-base sm:text-lg mt-1">
            {weatherInfo.description}
          </span>
          <span className="text-xs text-slate-400 font-medium">
            High {todayMax}{tempUnit} · Low {todayMin}{tempUnit}
          </span>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="bg-slate-50/70 hover:bg-slate-50 p-4 rounded-2xl border border-slate-100/80 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Wind Speed
            </span>
            <Wind className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-lg font-bold text-slate-800">
            {windDisplay} <span className="text-xs font-normal text-slate-500">{windUnit}</span>
          </div>
        </div>

        <div className="bg-slate-50/70 hover:bg-slate-50 p-4 rounded-2xl border border-slate-100/80 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Precipitation
            </span>
            <Droplets className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-lg font-bold text-slate-800">
            {todayForecast.precipitation.toFixed(1)} <span className="text-xs font-normal text-slate-500">mm</span>
          </div>
        </div>
      </div>
    </div>
  );
};
