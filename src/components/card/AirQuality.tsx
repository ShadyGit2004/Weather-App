import { Activity, Wind, AlertTriangle } from "lucide-react";

type AirQualityData = {
  co: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;

  usindex: number;
  gbdefraindex: number;
};

type AirQualityProps = {
  airQuality: AirQualityData;
};

const getAQIStatus = (aqi: number) => {
  if (aqi <= 50) {
    return {
      label: "Good",
      description: "Air quality is considered safe.",
    };
  }

  if (aqi <= 100) {
    return {
      label: "Moderate",
      description: "Air quality is acceptable for most people.",
    };
  }

  if (aqi <= 150) {
    return {
      label: "Unhealthy for sensitive groups",
      description: "Sensitive people may experience effects.",
    };
  }

  if (aqi <= 200) {
    return {
      label: "Unhealthy",
      description: "Everyone may begin to experience effects.",
    };
  }

  if (aqi <= 300) {
    return {
      label: "Very Unhealthy",
      description: "Health alert for everyone.",
    };
  }

  return {
    label: "Hazardous",
    description: "Health emergency conditions.",
  };
};

const AirQuality = ({ airQuality }: AirQualityProps) => {
  const aqi = airQuality.usindex;

  const status = getAQIStatus(aqi);

  return (
    <section className="rounded-3xl border bg-card/50 p-5 shadow-sm backdrop-blur-xl sm:p-6">
      {/* Header */}

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
            <Wind className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h2 className="font-semibold">Air Quality</h2>

            <p className="text-xs text-muted-foreground">
              Current air pollution
            </p>
          </div>
        </div>

        <Activity className="h-5 w-5 text-muted-foreground" />
      </div>

      {/* AQI */}

      <div className="mt-6 flex items-center gap-5">
        <div
          className="
            flex h-24 w-24 shrink-0 flex-col
            items-center justify-center rounded-full
            border-4 border-primary/20
            bg-primary/5
          "
        >
          <span className="text-3xl font-bold">{aqi}</span>

          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            US AQI
          </span>
        </div>

        <div>
          <h3 className="text-lg font-semibold">{status.label}</h3>

          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {status.description}
          </p>
        </div>
      </div>

      {/* Main pollutants */}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Pollutant label="PM2.5" value={airQuality.pm2_5} unit="µg/m³" />

        <Pollutant label="PM10" value={airQuality.pm10} unit="µg/m³" />
      </div>

      {/* Other pollutants */}

      <div className="mt-4 border-t pt-4">
        <p className="mb-3 text-xs font-medium text-muted-foreground">
          Other pollutants
        </p>

        <div className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">
          <SmallPollutant label="CO" value={airQuality.co} />

          <SmallPollutant label="NO₂" value={airQuality.no2} />

          <SmallPollutant label="O₃" value={airQuality.o3} />

          <SmallPollutant label="SO₂" value={airQuality.so2} />
        </div>
      </div>

      {/* Footer */}

      <div className="mt-5 flex items-center gap-2 rounded-xl bg-muted/50 p-3">
        <AlertTriangle className="h-4 w-4 shrink-0 text-muted-foreground" />

        <p className="text-[11px] leading-relaxed text-muted-foreground">
          AQI values are estimates and may vary depending on local conditions.
        </p>
      </div>
    </section>
  );
};

type PollutantProps = {
  label: string;
  value: number;
  unit: string;
};

const Pollutant = ({ label, value, unit }: PollutantProps) => {
  return (
    <div className="rounded-2xl border bg-background/50 p-4">
      <p className="text-xs text-muted-foreground">{label}</p>

      <div className="mt-1 flex items-baseline gap-1">
        <span className="text-xl font-bold">{value}</span>

        <span className="text-[10px] text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
};

type SmallPollutantProps = {
  label: string;
  value: number;
};

const SmallPollutant = ({ label, value }: SmallPollutantProps) => {
  return (
    <div>
      <p className="text-[10px] text-muted-foreground">{label}</p>

      <p className="text-sm font-medium">{value}</p>
    </div>
  );
};

export default AirQuality;
