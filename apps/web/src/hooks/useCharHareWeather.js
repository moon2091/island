import { useState, useEffect } from 'react';

const WEATHER_CODE_MAP = {
  0: 'Clear Sky',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Coastal Mist',
  48: 'Fog',
  51: 'Light Drizzle',
  53: 'Drizzle',
  61: 'Light Rain',
  63: 'Moderate Rain',
  80: 'Rain Showers',
  95: 'Thunderstorm',
};

/**
 * Fetches real live weather for Char Hare (21.84735° N, 90.44556° E)
 * from the free Open-Meteo API with date & 4 time-of-day slots.
 */
export function useCharHareWeather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=21.84735&longitude=90.44556&current=temperature_2m,weather_code&hourly=temperature_2m&timezone=Asia%2FDhaka&forecast_days=1';

    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || !data.current) return;
        const temp = Math.round(data.current.temperature_2m);
        const code = data.current.weather_code;
        const label = WEATHER_CODE_MAP[code] || 'Coastal Weather';
        const hourly = data.hourly?.temperature_2m || [];

        const todayLabel = new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });

        setWeather({
          temp,
          label,
          dateLabel: todayLabel,
          dawn: hourly[6] != null ? Math.round(hourly[6]) : null,
          noon: hourly[12] != null ? Math.round(hourly[12]) : null,
          sunset: hourly[17] != null ? Math.round(hourly[17]) : null,
          camp: hourly[21] != null ? Math.round(hourly[21]) : null,
        });
      })
      .catch(() => {
        // Hide weather widget gracefully if offline (never invent fake undated numbers)
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return weather;
}
