
import { CalendarDays, Droplets, Sun, Wind } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type DailyForecastData = {
  date: string;
  date_epoch: number;

  day: {
    maxtemp_c: number;
    mintemp_c: number;
    avgtemp_c: number;

    condition: {
      text: string;
      icon: string;
    };

    daily_chance_of_rain: number;
    daily_chance_of_snow: number;

    totalprecip_mm: number;
    maxwind_kph: number;

    avghumidity: number;
    uv: number;
  };

  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
  };
};

type DailyForecastProps = {
  forecastDays: DailyForecastData[];
  onDayClick?: (day: DailyForecastData) => void;
};

const DailyForecast = ({ forecastDays, onDayClick }: DailyForecastProps) => {
  if (!forecastDays || forecastDays.length === 0) {
    return null;
  }

  return (
    <section className="rounded-3xl border bg-card/50 p-4 shadow-sm backdrop-blur-xl sm:p-6">
      {/* Header */}

      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5" />

            <h2 className="text-lg font-semibold">7-Day Forecast</h2>
          </div>

          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Plan ahead with the week's forecast
          </p>
        </div>

        <span className="hidden rounded-full bg-muted px-3 py-1 text-xs font-medium sm:block">
          {forecastDays.length} Days
        </span>
      </div>

      {/* Carousel */}

      <div className="relative px-1 sm:px-8">
        <Carousel
          opts={{
            align: "start",
            dragFree: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3 pt-1">
            {forecastDays.map((day, index) => (
              <CarouselItem
                key={day.date_epoch}
                className="basis-[75%] pl-3 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <DailyCard
                  day={day}
                  isToday={index === 0}
                  onClick={() => onDayClick?.(day)}
                  className="cursor-pointer"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Desktop arrows */}

          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

type DailyCardProps = {
  day: DailyForecastData;
  isToday: boolean;
  onClick: () => void;
  className:string;
};

const DailyCard = ({ day, isToday, onClick, className }: DailyCardProps) => {
  const date = new Date(day.date_epoch * 1000);

  const dayName = isToday
    ? "Today"
    : date.toLocaleDateString("en-US", {
        weekday: "short",
      });

  const dateLabel = date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
  });

  return (
    <button
      onClick={onClick}
      className={`
        ${className}
        group w-full rounded-3xl border p-4 text-left
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
        focus:outline-none focus:ring-2 focus:ring-primary/50
        ${isToday ? "border-primary/40 bg-primary/5" : "bg-background/50"}
      `}
    >
      {/* Top */}

      <div className="flex items-start justify-between">
        <div>
          <p
            className={`text-sm font-semibold ${isToday ? "text-primary" : ""}`}
          >
            {dayName}
          </p>

          <p className="text-xs text-muted-foreground">{dateLabel}</p>
        </div>

        {isToday && (
          <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary">
            NOW
          </span>
        )}
      </div>

      {/* Weather */}

      <div className="mt-5 flex items-center justify-between">
        <img
          src={`https:${day.day.condition.icon}`}
          alt={day.day.condition.text}
          className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110"
        />

        <div className="text-right">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">
              {Math.round(day.day.maxtemp_c)}°
            </span>

            <span className="text-sm text-muted-foreground">
              {Math.round(day.day.mintemp_c)}°
            </span>
          </div>

          <p className="mt-1 max-w-30 text-xs text-muted-foreground">
            {day.day.condition.text}
          </p>
        </div>
      </div>

      {/* Rain probability */}

      <div className="mt-5 flex items-center gap-2">
        <Droplets className="h-4 w-4 text-blue-500" />

        <div className="flex-1">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Rain chance</span>

            <span className="font-medium">{day.day.daily_chance_of_rain}%</span>
          </div>

          {/* Progress */}

          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-blue-500 transition-all"
              style={{
                width: `${day.day.daily_chance_of_rain}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom stats */}

      <div className="mt-5 grid grid-cols-2 gap-2 border-t pt-4">
        <div className="flex items-center gap-2">
          <Wind className="h-3.5 w-3.5 text-muted-foreground" />

          <div>
            <p className="text-[10px] text-muted-foreground">Wind</p>

            <p className="text-xs font-medium">
              {Math.round(day.day.maxwind_kph)} km/h
            </p>
          </div>
        </div>

        <div className="flex justify-end items-center gap-2">
          <Sun className="h-3.5 w-3.5 text-muted-foreground" />

          <div>
            <p className="text-[10px] text-muted-foreground">UV</p>

            <p className="text-xs font-medium">{day.day.uv}</p>
          </div>
        </div>
      </div>
    </button>
  );
};

export default DailyForecast;