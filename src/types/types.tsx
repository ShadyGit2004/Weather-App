
export type WeatherAlertType = {
  headline: string;
  msgtype: string;
  severity: string;
  urgency: string;
  areas: string;
  category: string;
  event: string;
  certainty: string;
  note: string;
  effective: string;
  expires: string;
  desc: string;
  instruction: string;
};

export type HourForecast = {
  time: string;
  time_epoch: number;

  temp_c: number;
  feelslike_c: number;

  condition: {
    text: string;
    icon: string;
    code: number;
  };

  is_day: number;

  chance_of_rain: number;
  chance_of_snow: number;

  precip_mm: number;
  humidity: number;

  wind_kph: number;
  wind_dir: string;

  cloud: number;
  uv: number;
  vis_km: number;
};

export type ForecastDay = {
  date: string;
  date_epoch: number;

  day: {
    avgtemp_c: number;
    maxtemp_c: number;
    mintemp_c: number;

    condition: {
      text: string;
      icon: string;
      code: number;
    };

    avghumidity: number;
    daily_chance_of_rain: number;
    daily_chance_of_snow: number;

    totalprecip_mm: number;
    maxwind_kph: number;
    uv: number;
  };

  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number;
    is_sun_up: number;
    is_moon_up: number;
  };

  hour: HourForecast[];
};

export type WeatherType = {
  location: {
    name: string;
    region: string;
    country: string;
    tz_id: string;
    localtime: string;
    lat: number;
    lon: number;
  };

  current: {
    temp_c: number;
    feelslike_c: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };

    is_day: number;

    humidity: number;
    cloud: number;
    uv: number;
    vis_km: number;

    wind_kph: number;
    wind_dir: string;
    gust_kph: number;

    precip_mm: number;
    chance_of_rain: number;
    chance_of_snow: number;

    pressure_mb: number;
    dewpoint_c: number;

    air_quality?: {
      co: number;
      no2: number;
      o3: number;
      pm2_5: number;
      pm10: number;
      so2: number;
      us_epa_index: number;
      gb_defra_index: number;
    };
  };

  forecast: {
    forecastday: ForecastDay[];
  };

  alerts: {
    alert: WeatherAlertType[];
  };
};

export type WeatherConditionType = {
  clear: string[];
  cloudy: string[];
  rain: string[];
  storm: string[];
  snow: string[];
  fog: string[];
  dust: string[];
};

export type suggestionsType = {
  name: string;
  region: string;
  country: string;
};
