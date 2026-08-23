// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// const HourlyForecast = ({hourlyForecast}) => {
//   // console.log(hourlyForecast);

//   function getHourlyTime(time:string){   
//     const now = new Date();
//     const dayTime = new Date(time);
    
//     // console.log(
//     //   now.toLocaleString("en-In", {
//     //     timeStyle: "short",
//     //   }),
//     //   dayTime.toLocaleString("en-In", {
//     //     timeStyle: "short",
//     //   })
//     // );    
//     // console.log(
//     //   now.getHours() === dayTime.getHours() 
//     //   ? "Now"
//     //   : dayTime.toLocaleString("en-In", {
//     //   timeStyle: "short",})
//     // );    

//     if (now.getHours() === dayTime.getHours()) return "Now";
    
//     return dayTime.toLocaleString("en-In", {
//       timeStyle: "short",
//     }); 
//   }  

//   return (
//     <>
//       <span className="text-center">Today ({hourlyForecast.length} Hours)</span>
//       <Carousel className="w-full">
//         <CarouselContent className="-ml-1">
//           {hourlyForecast.map((f, idx:number) => (
//             <CarouselItem key={idx} className="min-w-35 basis-1/6 pl-1 md:basis-1/8 lg:basis-1/12">
//               <div className="p-1">
//                 <Card className="text-center mt-1">
//                   {/* <CardHeader>
//                     <CardTitle>{getHourlyTime(f.time)}</CardTitle>
//                     <CardDescription>
//                       <img
//                         src={f.condition.icon}
//                         alt="weather_condition"
//                         className="h-8 inline"
//                       />
//                       <br />
//                       <small>{f.condition.text}</small>
//                       <small>cloud : {f.cloud}%</small> <br />
//                       <small>   chance of rain : {f.chance_of_rain}%</small>
//                     </CardDescription>
//                   </CardHeader> */}
                  
//                   <CardContent className="flex flex-col items-center justify-center">
//                     <span>{getHourlyTime(f.time)}</span>
//                     <div className="text-center mt-1">
//                       <img
//                         src={f.condition.icon}
//                         alt="weather_condition"
//                         className="h-8 inline"
//                       />
//                       <br />
//                       <small className="text-gray-400">{f.condition.text}</small> <br />
//                       {/* <small>cloud : {f.cloud}%</small> <br /> */}
//                       <small>   chance of rain : {f.chance_of_rain}%</small>
//                     </div>
//                     {/* <small>feels like : {f.feelslike_c} ℃</small> */}
//                     <span className="text-sm font-medium">{f.temp_c} ℃</span>
//                   </CardContent>
//                 </Card>
//               </div>
//             </CarouselItem>
//           ))}
//         </CarouselContent>
//         <CarouselPrevious className="hidden md:flex" />
//         <CarouselNext className="hidden md:flex" />
//       </Carousel>
//     </>
//   );
// }

// export default HourlyForecast

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { Clock3, Droplets, Wind } from "lucide-react";

type HourlyWeather = {
  time_epoch: number;
  time: string;
  temp_c: number;
  feelslike_c: number;

  is_day: number;

  condition: {
    text: string;
    icon: string;
  };

  chance_of_rain: number;
  chance_of_snow: number;

  humidity: number;
  wind_kph: number;
  wind_dir: string;

  precip_mm: number;
};

type ForecastDay = {
  date: string;
  date_epoch: number;
  hour: HourlyWeather[];
};

type HourlyForecastProps = {
  forecastDays: ForecastDay[];
  currentEpoch?: number;
  onHourClick?: (hour: HourlyWeather) => void;
};

const HourlyForecast = ({
  forecastDays,
  currentEpoch,
  onHourClick,
}: HourlyForecastProps) => {
  /*
    Saare days ke hours ko ek array mein combine kar rahe hain.
  */

  const allHours = forecastDays.flatMap((day) => day.hour);

  /*
    Current hour ke baad ke next 24 hours.
  */

  const now = currentEpoch ?? Math.round(Date.now() / 1000);

  const next24Hours = allHours
    .filter((hour) => {
    //   console.log(
    //   new Date(hour.time_epoch * 1000).toLocaleTimeString(),
    //   hour.time_epoch,
    //   now,
    //   hour.time_epoch >= now,
    //   hour.time_epoch - now,
    //   hour.time_epoch - now >= -1800 && hour.time_epoch - now <= 0
    //     ? "now"
    //     : "-",
    //   hour.time_epoch - now >= -1800 ? "next" : "prev"
    // );
    // return hour.time_epoch >= now
    // return hour.time_epoch - now > -1800; 
    return hour.time_epoch >= now; 
  }).slice(0, 24);  

  if (next24Hours.length === 0) {
    return null;
  }

  return (
    <section className="rounded-3xl border bg-card/50 p-4 shadow-sm backdrop-blur-xl sm:p-6">
      {/* Header */}

      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Clock3 className="h-5 w-5" />

            <h2 className="text-lg font-semibold">Hourly Forecast</h2>
          </div>

          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Weather for the next {next24Hours.length} hours
          </p>
        </div>

        <span className="hidden rounded-full bg-muted px-3 py-1 text-xs font-medium sm:block">
          {next24Hours.length} Hours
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
          <CarouselContent className="-ml-2 pt-2.5">
            {next24Hours.map((hour) => (
              <CarouselItem
                key={hour.time_epoch}
                className="basis-[42%] pl-2 xs:basis-[32%] sm:basis-1/4 md:basis-1/5 lg:basis-1/6 xl:basis-[13%]"
              >
                <HourlyCard
                  hour={hour}
                  onClick={() => onHourClick?.(hour)}
                  className="cursor-pointer"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Desktop navigation */}

          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

type HourlyCardProps = {
  hour: HourlyWeather;
  onClick: () => void;
  className: string;
};

const HourlyCard = ({ hour, onClick, className }: HourlyCardProps) => {
  const date = new Date(hour.time_epoch * 1000);

  const hourLabel = date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  // console.log(
  //   new Date(hour.time_epoch * 1000).toLocaleTimeString(),
  //   currTime,
  //   currTime < 1800 ? "Now" : "-"
  // );
  const isNow = Math.abs(hour.time_epoch - Math.floor(Date.now() / 1000)) < 3600;
  // const isNow = currTime < 1800;
 
  return (
    <div
      onClick={onClick}
      className={`
        ${className}
        group relative flex min-h-47.5 flex-col items-center
        justify-between rounded-2xl border p-3
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        ${isNow ? "border-primary/40 bg-primary/5" : "bg-background/50"}
      `}
    >
      {/* Time */}

      <div className="text-center">
        {isNow && (
          <span className="absolute py-0.5 px-1.5 z-50 rounded-2xl bg-accent -top-1.75 -right-1.5 block text-[10px] font-bold uppercase tracking-wider text-primary">
            Now
          </span>
        )}

        <p className="text-sm font-semibold">{hourLabel}</p>
      </div>

      {/* Weather Icon */}

      <img
        src={`https:${hour.condition.icon}`}
        alt={hour.condition.text}
        className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110"
      />

      {/* Temperature */}

      <div className="text-center">
        <p className="text-2xl font-bold tracking-tight">
          {Math.round(hour.temp_c)}°
        </p>

        <p className="text-[11px] text-muted-foreground">
          Feels {Math.round(hour.feelslike_c)}°
        </p>
      </div>

      {/* Rain */}

      <div className="flex items-center gap-1 text-xs">
        <Droplets className="h-3.5 w-3.5 text-blue-500" />
        <span>{hour.chance_of_rain}%</span>
      </div>

      {/* Bottom Info */}

      <div className="flex w-full items-center justify-between border-t mt-1 pt-2 text-[10px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <Wind className="h-3 w-3" />

          <span>{Math.round(hour.wind_kph)}</span>
        </div>

        <span>{hour.wind_dir}</span>
      </div>
    </div>
  );
};

export default HourlyForecast;