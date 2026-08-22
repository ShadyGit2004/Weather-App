import {
  Droplets,
  Eye,
  Gauge,
  Thermometer,
  Umbrella,
  Wind,
  Sun,
} from "lucide-react";

type WeatherStatsData = {
  humidity: number;
  visibilityKm: number;
  pressureMb: number;
  feelslikeC: number;
  dewpointC: number;
  windKph: number;
  windDir: string;
  uv: number;
  chanceOfRain: number;
};

type WeatherStatsProps = {
  data: WeatherStatsData;
};

const WeatherStats = ({ data }: WeatherStatsProps) => {
  return (
    <section className="rounded-3xl border bg-card/50 p-4 shadow-sm backdrop-blur-xl sm:p-6">
      {/* Header */}

      <div className="mb-5">
        <h2 className="text-lg font-semibold">Weather Details</h2>

        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          Current atmospheric conditions
        </p>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard
          icon={<Droplets />}
          label="Humidity"
          value={`${data.humidity}%`}
        />

        <StatCard
          icon={<Eye />}
          label="Visibility"
          value={`${data.visibilityKm} km`}
        />

        <StatCard
          icon={<Gauge />}
          label="Pressure"
          value={`${data.pressureMb} mb`}
        />

        <StatCard
          icon={<Thermometer />}
          label="Feels Like"
          value={`${Math.round(data.feelslikeC)}°C`}
        />

        <StatCard
          icon={<Thermometer />}
          label="Dew Point"
          value={`${Math.round(data.dewpointC)}°C`}
        />

        <StatCard
          icon={<Wind />}
          label="Wind"
          value={`${Math.round(data.windKph)} km/h`}
          subValue={data.windDir}
        />

        <StatCard icon={<Sun />} label="UV Index" value={`${data.uv}`} />

        <StatCard
          icon={<Umbrella />}
          label="Rain Chance"
          value={`${data.chanceOfRain}%`}
        />
      </div>
    </section>
  );
};

type StatCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
};

const StatCard = ({ icon, label, value, subValue }: StatCardProps) => {
  return (
    <div
      className="
        group rounded-2xl border bg-background/50 p-4
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-md
      "
    >
      <div className="flex items-center gap-3">
        <div
          className="
            flex h-9 w-9 shrink-0 items-center justify-center
            rounded-xl bg-muted
            transition-colors
            group-hover:bg-primary/10
          "
        >
          <span className="h-4 w-4 [&>svg]:h-4 [&>svg]:w-4">{icon}</span>
        </div>

        <div className="min-w-0">
          <p className="text-[11px] text-muted-foreground">{label}</p>

          <div className="flex items-baseline gap-1">
            <p className="truncate text-base font-semibold">{value}</p>

            {subValue && (
              <span className="text-[10px] text-muted-foreground">
                {subValue}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherStats;
