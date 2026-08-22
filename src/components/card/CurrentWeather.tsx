import { MapPin, Wind, Droplets, Eye, Sun, Heart, Download, Share2 } from "lucide-react";
import { toast } from "sonner";

type CurrentWeatherProps = {
  location: {
    name: string;
    region: string;
    country: string;
  };

  current: {
    temp_c: number;
    feelslike_c: number;
    condition: {
      text: string;
      icon: string;
    };
    humidity: number;
    wind_kph: number;
    wind_dir: string;
    vis_km: number;
    uv: number;
  };

  backgroundImage: string;

  isFavorite?: boolean;
  onFavorite?: () => void;
};

const CurrentWeather = ({
  location,
  current,
  backgroundImage,
  isFavorite = false,
  onFavorite,
}: CurrentWeatherProps) => {
  return (
    <section
      className="relative min-h-125 overflow-hidden rounded-[2rem] bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-black/70 via-black/30 to-black/80" />

      <div className="relative z-10 flex min-h-125 flex-col justify-between p-5 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-2 text-white">
            <MapPin className="mt-1 h-4 w-4" />

            <div>
              <h2 className="text-lg font-semibold">{location.name}</h2>

              <p className="text-sm text-white/70">
                {location.region}, {location.country}
              </p>
            </div>
          </div>

          {/* Favorite, Share and Download */}
          <div className="flex flex-row-reverse item-center gap-5">
            <button
              onClick={() => toast.info("Share feature need to implement")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white/20"
            >
              <Share2 className="h-5 w-5" />
            </button>
            <button
              onClick={() => toast.info("Download feature need to implement")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white/20"
            >
              <Download className="h-5 w-5" />
            </button>
            <button
              onClick={onFavorite}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white/20"
            >
              <Heart
                className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Main Weather */}
        <div className="flex flex-col items-center text-center text-white">
          <img
            src={`https:${current.condition.icon}`}
            alt={current.condition.text}
            className="h-24 w-24 object-contain drop-shadow-2xl"
          />

          <div className="flex items-start">
            <span className="text-7xl font-semibold tracking-tight sm:text-8xl">
              {Math.round(current.temp_c)}
            </span>

            <span className="mt-3 text-3xl font-light">°C</span>
          </div>

          <h3 className="mt-2 text-xl font-medium">{current.condition.text}</h3>

          <p className="mt-1 text-sm text-white/70">
            Feels like {Math.round(current.feelslike_c)}°C
          </p>
        </div>

        {/* Important Stats */}
        <div className="rounded-3xl border border-white/15 bg-white/10 p-3.5 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <WeatherStat
              icon={<Droplets className="h-4 w-4" />}
              label="Humidity"
              value={`${current.humidity}%`}
            />

            <WeatherStat
              icon={<Wind className="h-4 w-4" />}
              label="Wind"
              value={`${current.wind_kph} km/h ${current.wind_dir}`}
            />

            <WeatherStat
              icon={<Eye className="h-4 w-4" />}
              label="Visibility"
              value={`${current.vis_km} km`}
            />

            <WeatherStat
              icon={<Sun className="h-4 w-4" />}
              label="UV Index"
              value={String(current.uv)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

type WeatherStatProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

const WeatherStat = ({ icon, label, value }: WeatherStatProps) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-black/10 p-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-white/60">{label}</p>

        <p className="truncate text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );
};

export default CurrentWeather;
