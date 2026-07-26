import React, { useState } from 'react';
import { DailyForecastDay } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherUtils';
import { Calendar, Umbrella, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface ForecastListProps {
  forecast: DailyForecastDay[];
  unit: 'metric' | 'imperial';
}

export const ForecastList: React.FC<ForecastListProps> = ({ forecast, unit }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const isMetric = unit === 'metric';
  const tempUnit = isMetric ? '°' : '°F';

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-sky-500" />
          7-Day Outlook
        </h3>
        <span className="text-[11px] text-slate-400 font-medium">
          Select day for details
        </span>
      </div>

      {/* 7-Day Horizontal Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
        {forecast.slice(0, 7).map((day, idx) => {
          const weatherInfo = getWeatherInfo(day.weathercode);
          const isSelected = selectedDayIndex === idx;

          const maxTemp = isMetric
            ? Math.round(day.maxTemp)
            : Math.round((day.maxTemp * 9) / 5 + 32);

          const minTemp = isMetric
            ? Math.round(day.minTemp)
            : Math.round((day.minTemp * 9) / 5 + 32);

          return (
            <button
              key={day.date}
              type="button"
              onClick={() => setSelectedDayIndex(idx)}
              className={`flex flex-col items-center justify-between py-4 px-2.5 rounded-2xl transition-all duration-200 cursor-pointer ${
                day.isToday
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-200 ring-2 ring-sky-500 ring-offset-2'
                  : isSelected
                  ? 'bg-sky-50 border-sky-300 border text-slate-900 shadow-xs'
                  : 'bg-slate-50/60 hover:bg-slate-100/80 border border-slate-100 text-slate-800'
              }`}
            >
              {/* Day Name */}
              <span
                className={`text-[11px] font-bold tracking-wider ${
                  day.isToday ? 'text-white/90 uppercase' : 'text-slate-400 font-mono'
                }`}
              >
                {day.dayName}
              </span>

              {/* Weather Emoji */}
              <span className="text-2xl sm:text-3xl my-2 transform hover:scale-110 transition-transform">
                {weatherInfo.emoji}
              </span>

              {/* Temperature Range */}
              <div className="text-center">
                <span
                  className={`block text-sm font-bold ${
                    day.isToday ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  {maxTemp}{tempUnit}
                </span>
                <span
                  className={`block text-xs font-medium ${
                    day.isToday ? 'text-white/80' : 'text-slate-400'
                  }`}
                >
                  {minTemp}{tempUnit}
                </span>
              </div>

              {/* Precipitation Indicator */}
              <div
                className={`mt-2 text-[10px] font-semibold flex items-center gap-0.5 ${
                  day.isToday ? 'text-white/90' : 'text-sky-600'
                }`}
              >
                {day.precipitation > 0 ? (
                  <>
                    <Umbrella className="w-2.5 h-2.5" />
                    <span>{day.precipitation.toFixed(1)}m</span>
                  </>
                ) : (
                  <span className="opacity-50">0mm</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Day Detail Strip */}
      {forecast[selectedDayIndex] && (
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-50/50 p-3 rounded-2xl">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">
              {forecast[selectedDayIndex].isToday
                ? 'Today'
                : new Date(forecast[selectedDayIndex].date + 'T00:00:00').toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                  })}
              :
            </span>
            <span className="text-slate-600 font-medium">
              {getWeatherInfo(forecast[selectedDayIndex].weathercode).description}
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <span className="flex items-center gap-1 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5 text-rose-500" /> Max:{' '}
              <strong className="text-slate-800">
                {isMetric
                  ? Math.round(forecast[selectedDayIndex].maxTemp)
                  : Math.round((forecast[selectedDayIndex].maxTemp * 9) / 5 + 32)}
                {tempUnit}
              </strong>
            </span>
            <span className="flex items-center gap-1 font-medium">
              <ArrowDownRight className="w-3.5 h-3.5 text-sky-500" /> Min:{' '}
              <strong className="text-slate-800">
                {isMetric
                  ? Math.round(forecast[selectedDayIndex].minTemp)
                  : Math.round((forecast[selectedDayIndex].minTemp * 9) / 5 + 32)}
                {tempUnit}
              </strong>
            </span>
            <span className="flex items-center gap-1 font-medium">
              <Umbrella className="w-3.5 h-3.5 text-indigo-500" /> Precip:{' '}
              <strong className="text-slate-800">
                {forecast[selectedDayIndex].precipitation.toFixed(1)} mm
              </strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
