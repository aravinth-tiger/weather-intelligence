import { PlanningTip } from '../types/weather';

export interface WeatherCodeInfo {
  description: string;
  emoji: string;
  iconType: 'sun' | 'cloud-sun' | 'cloud' | 'cloud-fog' | 'cloud-drizzle' | 'cloud-rain' | 'cloud-snow' | 'cloud-lightning';
}

/**
 * Maps WMO Weather Interpretation Codes (WW) from Open-Meteo to human-readable strings & icons
 */
export function getWeatherInfo(code: number): WeatherCodeInfo {
  switch (code) {
    case 0:
      return { description: 'Clear Sky', emoji: '☀️', iconType: 'sun' };
    case 1:
      return { description: 'Mainly Clear', emoji: '🌤️', iconType: 'cloud-sun' };
    case 2:
      return { description: 'Partly Cloudy', emoji: '⛅', iconType: 'cloud-sun' };
    case 3:
      return { description: 'Overcast', emoji: '☁️', iconType: 'cloud' };
    case 45:
    case 48:
      return { description: 'Foggy', emoji: '🌫️', iconType: 'cloud-fog' };
    case 51:
    case 53:
    case 55:
      return { description: 'Light Drizzle', emoji: '🌦️', iconType: 'cloud-drizzle' };
    case 56:
    case 57:
      return { description: 'Freezing Drizzle', emoji: '🌧️', iconType: 'cloud-drizzle' };
    case 61:
      return { description: 'Slight Rain', emoji: '🌧️', iconType: 'cloud-rain' };
    case 63:
      return { description: 'Moderate Rain', emoji: '🌧️', iconType: 'cloud-rain' };
    case 65:
      return { description: 'Heavy Rain', emoji: '🌧️', iconType: 'cloud-rain' };
    case 66:
    case 67:
      return { description: 'Freezing Rain', emoji: '🌧️', iconType: 'cloud-rain' };
    case 71:
    case 73:
    case 75:
      return { description: 'Snow Fall', emoji: '❄️', iconType: 'cloud-snow' };
    case 77:
      return { description: 'Snow Grains', emoji: '❄️', iconType: 'cloud-snow' };
    case 80:
    case 81:
    case 82:
      return { description: 'Rain Showers', emoji: '🌦️', iconType: 'cloud-rain' };
    case 85:
    case 86:
      return { description: 'Snow Showers', emoji: '🌨️', iconType: 'cloud-snow' };
    case 95:
      return { description: 'Thunderstorm', emoji: '🌩️', iconType: 'cloud-lightning' };
    case 96:
    case 99:
      return { description: 'Thunderstorm with Hail', emoji: '⛈️', iconType: 'cloud-lightning' };
    default:
      return { description: 'Variable Weather', emoji: '🌡️', iconType: 'cloud-sun' };
  }
}

/**
 * Format ISO date string (e.g. "2026-07-26") to short day name (e.g., "MON", "TODAY")
 */
export function formatDayName(dateStr: string, index: number): string {
  if (index === 0) return 'TODAY';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
}

/**
 * Rule-based recommendation engine for planning tips
 */
export function generatePlanningTips(
  currentTemp: number,
  windSpeed: number,
  todayMaxTemp: number,
  todayMinTemp: number,
  maxPrecip: number,
  weathercode: number
): PlanningTip[] {
  const tips: PlanningTip[] = [];

  // 1. Precipitation rule
  if (maxPrecip > 2 || [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(weathercode)) {
    tips.push({
      id: 'precip-umbrella',
      category: 'Safety',
      title: 'Rain Expected',
      description: `High likelihood of precipitation (${maxPrecip.toFixed(1)} mm). Carry an umbrella and waterproof jacket.`,
      variant: 'rose',
    });
  } else {
    tips.push({
      id: 'precip-clear',
      category: 'Safety',
      title: 'Dry Conditions',
      description: 'Minimal precipitation expected. No umbrella needed for today.',
      variant: 'slate',
    });
  }

  // 2. Temperature extreme rules
  if (todayMaxTemp >= 32) {
    tips.push({
      id: 'temp-hot',
      category: 'Apparel',
      title: 'Extreme Heat',
      description: `Peak temp of ${Math.round(todayMaxTemp)}°C. Stay hydrated, wear breathable clothing, and avoid midday direct sun.`,
      variant: 'amber',
    });
  } else if (todayMinTemp <= 10) {
    tips.push({
      id: 'temp-cold',
      category: 'Apparel',
      title: 'Cool Weather',
      description: `Lows dipping to ${Math.round(todayMinTemp)}°C. Wear warm layers or a cozy coat during evening hours.`,
      variant: 'amber',
    });
  } else {
    tips.push({
      id: 'temp-mild',
      category: 'Apparel',
      title: 'Mild Temperature',
      description: `Comfortable range (${Math.round(todayMinTemp)}°C – ${Math.round(todayMaxTemp)}°C). A light layer or sweater is ideal.`,
      variant: 'amber',
    });
  }

  // 3. Activity recommendation rule
  if (maxPrecip <= 1.0 && weathercode <= 2 && windSpeed < 25 && todayMaxTemp >= 15 && todayMaxTemp <= 30) {
    tips.push({
      id: 'act-outdoor',
      category: 'Activity',
      title: 'Outdoor Prime',
      description: 'Clear skies and pleasant breeze. Great day for outdoor sports, light hiking, or dining outside.',
      variant: 'sky',
    });
  } else if (windSpeed >= 25) {
    tips.push({
      id: 'act-windy',
      category: 'Activity',
      title: 'Breezy & Gusty',
      description: `Wind speeds reaching ${windSpeed.toFixed(1)} km/h. Secure loose outdoor furniture and exercise caution.`,
      variant: 'sky',
    });
  } else {
    tips.push({
      id: 'act-general',
      category: 'Activity',
      title: 'Flexible Plans',
      description: 'Suitable weather for normal daily routines. Keep an eye on local sky updates if heading out.',
      variant: 'sky',
    });
  }

  return tips;
}
