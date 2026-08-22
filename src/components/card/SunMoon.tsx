import { Moon, Sunrise, Sunset, MoonStar } from "lucide-react";

type SunMoonData = {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  moonPhase: string;
  moonIllumination: number;
};

type SunMoonProps = {
  data: SunMoonData;
};

const SunMoon = ({ data }: SunMoonProps) => {
  return (
    <section className="rounded-3xl border bg-card/50 p-4 shadow-sm backdrop-blur-xl sm:p-6">
      {/* Header */}

      <div className="mb-6">
        <h2 className="text-lg font-semibold">Sun & Moon</h2>

        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          Today's daylight and lunar information
        </p>
      </div>

      {/* Sun */}

      <div className="rounded-2xl border bg-background/50 p-4 sm:p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/10">
            <Sunrise className="h-5 w-5 text-orange-500" />
          </div>

          <div>
            <p className="font-medium">Sun</p>

            <p className="text-xs text-muted-foreground">Daylight hours</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TimeCard icon={<Sunrise />} label="Sunrise" value={data.sunrise} />

          <TimeCard icon={<Sunset />} label="Sunset" value={data.sunset} />
        </div>
      </div>

      {/* Moon */}

      <div className="mt-4 rounded-2xl border bg-background/50 p-4 sm:p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10">
            <Moon className="h-5 w-5 text-indigo-500" />
          </div>

          <div>
            <p className="font-medium">Moon</p>

            <p className="text-xs text-muted-foreground">Lunar information</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <TimeCard
            icon={<MoonStar />}
            label="Moonrise"
            value={data.moonrise}
          />

          <TimeCard icon={<Moon />} label="Moonset" value={data.moonset} />

          <div className="rounded-xl bg-muted/40 p-3">
            <p className="text-[11px] text-muted-foreground">Phase</p>

            <p className="mt-1 text-sm font-medium">{data.moonPhase}</p>
          </div>

          <div className="rounded-xl bg-muted/40 p-3">
            <p className="text-[11px] text-muted-foreground">Illumination</p>

            <p className="mt-1 text-sm font-medium">{data.moonIllumination}%</p>
          </div>
        </div>
      </div>
    </section>
  );
};

type TimeCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

const TimeCard = ({ icon, label, value }: TimeCardProps) => {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
      <div className="text-muted-foreground [&>svg]:h-4 [&>svg]:w-4">
        {icon}
      </div>

      <div>
        <p className="text-[11px] text-muted-foreground">{label}</p>

        <p className="mt-1 text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
};

export default SunMoon;
