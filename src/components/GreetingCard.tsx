import { useEffect, useState } from 'react';

type WeatherData = {
  temperature: number;
  weatherCode: number;
};

type WeatherResponse = {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
  };
};

function getGreeting(hour: number): string {
  if (hour < 12) return 'Good Morning, Welcome to ChiFy!';
  if (hour < 17) return 'Good Afternoon, Welcome to ChiFy!';
  return 'Good Evening, Welcome to ChiFy!';
}

function formatDate(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-NG', {
    timeZone: 'Africa/Lagos',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.weekday}, ${values.month} ${values.day} ${values.year}`;
}

function isRainy(weatherCode: number): boolean {
  return (weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82) || weatherCode >= 95;
}

function weatherDescription(weatherCode: number): string {
  if (isRainy(weatherCode)) return 'Rainy';
  if (weatherCode === 0) return 'Sunny';
  if (weatherCode <= 3) return 'Partly cloudy';
  if (weatherCode <= 48) return 'Cloudy';
  return 'Cloudy';
}

function timeIcon(hour: number, weatherCode?: number): string {
  if (weatherCode !== undefined && isRainy(weatherCode)) return '🌧️';
  if (hour < 12) return '☀️';
  if (hour < 17) return '🌤️';
  return '🌙';
}

export function GreetingCard() {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://api.open-meteo.com/v1/forecast?latitude=6.20&longitude=6.73&current=temperature_2m,weather_code&timezone=Africa%2FLagos', {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const data = await response.json() as WeatherResponse;
        const temperature = data.current?.temperature_2m;
        const weatherCode = data.current?.weather_code;
        if (typeof temperature !== 'number' || typeof weatherCode !== 'number') return null;
        return { temperature, weatherCode };
      })
      .then((data) => {
        if (data) setWeather(data);
      })
      .catch(() => undefined);

    return () => controller.abort();
  }, []);

  const hour = Number(new Intl.DateTimeFormat('en-NG', {
    timeZone: 'Africa/Lagos',
    hour: 'numeric',
    hour12: false,
  }).format(now));
  const weatherText = weather
    ? `${Math.round(weather.temperature)}°C ${weatherDescription(weather.weatherCode)} in Asaba`
    : 'Checking weather in Asaba';

  return (
    <section className="bg-[#f4e6ff] px-4 pb-5 pt-32 sm:px-6 sm:pb-7 sm:pt-36 lg:px-8">
      <div className="mx-auto flex max-w-5xl items-center gap-4 rounded-[1.75rem] border border-primary-900/20 bg-neutral-900 px-5 py-5 shadow-2xl shadow-primary-900/15 sm:gap-6 sm:px-8 sm:py-6">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-primary-400/20 bg-neutral-800 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
          {timeIcon(hour, weather?.weatherCode)}
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-semibold leading-tight text-white sm:text-4xl">
            {getGreeting(hour)}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-400 sm:text-base">
            <span>{formatDate(now)}</span>
            <span className="hidden h-1 w-1 rounded-full bg-neutral-600 sm:block" />
            <span>{weatherText}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
