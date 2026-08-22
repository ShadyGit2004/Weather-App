import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

import { Button } from "@/components/ui/button";
import {
  Cloud,
  Droplets,
  Eye,
  Gauge,
  Umbrella,
  Wind,
  Sun,
//   Thermometer,
  X,
} from "lucide-react";

type WeatherDetailsDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedHour?: any;
  selectedDay?: any;
};

const WeatherDetailsDrawer = ({
  open,
  onOpenChange,
  selectedHour,
  selectedDay,
}: WeatherDetailsDrawerProps) => {

  const isHour = !!selectedHour;
  const data = selectedHour || selectedDay;

  if (!data) return null;

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-3xl overflow-x-auto scrollbar-none">
          <DrawerHeader className="text-left">
            <div className="flex items-start justify-between">
              <div>
                <DrawerTitle className="text-xl sm:text-2xl text-left">
                  {isHour ? formatHour(data.time) : formatDate(data.date)}
                </DrawerTitle>

                <DrawerDescription className="my-1 text-left">
                  {data.condition?.text || data.day?.condition?.text}
                </DrawerDescription>
              </div>

              <DrawerClose>
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover:bg-muted/30 rounded-full"
                >
                  <X />
                </Button>
              </DrawerClose>
            </div>
          </DrawerHeader>

          {/* Main Weather */}

          <div className="px-4">
            <div className="rounded-3xl border bg-muted/30 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-5xl font-bold">
                    {isHour
                      ? Math.round(data.temp_c)
                      : Math.round(data.day.avgtemp_c)}
                    °
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {isHour
                      ? `Feels like ${Math.round(data.feelslike_c)}°C`
                      : `${Math.round(data.day.mintemp_c)}°C — ${Math.round(
                          data.day.maxtemp_c
                        )}°C`}
                  </p>
                </div>

                <img
                  src={
                    isHour
                      ? `https:${data.condition.icon}`
                      : `https:${data.day.condition.icon}`
                  }
                  alt=""
                  className="h-20 w-20"
                />
              </div>
            </div>

            {/* Details */}

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Detail
                icon={<Droplets />}
                label="Humidity"
                value={
                  isHour ? `${data.humidity}%` : `${data.day.avghumidity}%`
                }
              />

              <Detail
                icon={<Umbrella />}
                label="Rain Chance"
                value={
                  isHour
                    ? `${data.chance_of_rain}%`
                    : `${data.day.daily_chance_of_rain}%`
                }
              />

              <Detail
                icon={<Wind />}
                label="Wind"
                value={
                  isHour
                    ? `${data.wind_kph} km/h`
                    : `${data.day.maxwind_kph} km/h`
                }
              />

              <Detail
                icon={<Eye />}
                label="Visibility"
                value={
                  isHour ? `${data.vis_km} km` : `${data.day.avgvis_km} km`
                }
              />

              <Detail
                icon={<Gauge />}
                label="Pressure"
                value={isHour ? `${data.pressure_mb} mb` : "—"}
              />

              <Detail
                icon={<Sun />}
                label="UV Index"
                value={isHour ? `${data.uv}` : `${data.day.uv}`}
              />
            </div>

            {/* Daily only */}

            {!isHour && (
              <div className="mt-4 rounded-3xl border bg-muted/30 p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Cloud className="h-5 w-5" />

                  <h3 className="font-semibold">Sun & Moon</h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Info label="Sunrise" value={data.astro.sunrise} />

                  <Info label="Sunset" value={data.astro.sunset} />

                  <Info label="Moonrise" value={data.astro.moonrise} />

                  <Info label="Moonset" value={data.astro.moonset} />

                  <Info label="Moon Phase" value={data.astro.moon_phase} />

                  <Info
                    label="Illumination"
                    value={`${data.astro.moon_illumination}%`}
                  />
                </div>
              </div>
            )}
          </div>

          <DrawerFooter>
            <DrawerClose className={"mt-4"}>
              <Button variant="outline">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};


function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border bg-background/50 p-4">

      <div className="flex items-center gap-2 text-muted-foreground">

        <span className="[&>svg]:h-4 [&>svg]:w-4">
          {icon}
        </span>

        <span className="text-xs">
          {label}
        </span>

      </div>

      <p className="mt-2 text-sm font-semibold">
        {value}
      </p>

    </div>
  );
}


function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-background/50 p-3">

      <p className="text-xs text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold">
        {value}
      </p>

    </div>
  );
}


function formatHour(time: string) {
  return new Date(time).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

export default WeatherDetailsDrawer;