export interface GeoCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  country_code?: string;
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  weathercode: number;
  time: string;
  is_day?: number;
}

export interface DailyForecastDay {
  date: string;
  dayName: string;
  maxTemp: number;
  minTemp: number;
  precipitation: number;
  weathercode: number;
  isToday: boolean;
}

export interface WeatherData {
  city: GeoCity;
  current: CurrentWeather;
  daily: DailyForecastDay[];
  updatedAt: string;
}

export interface PlanningTip {
  id: string;
  category: 'Activity' | 'Apparel' | 'Safety' | 'General';
  title: string;
  description: string;
  variant: 'sky' | 'amber' | 'emerald' | 'slate' | 'rose';
}
