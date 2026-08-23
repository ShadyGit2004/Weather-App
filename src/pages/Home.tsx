import { ModeToggle } from "@/components/theme/toggleTheme"

import { toast } from "sonner"
// import { Spinner } from "@/components/ui/spinner"
import { useEffect, useState } from "react"
import { SearchBar } from "@/components/searchbar/SearchBar"
import { useWeatherContext } from "@/contexts/WeatherContext"
import { getWeatherByCoordinates, getWeatherInfo } from "@/services/weatherService"
import useRecentSearch from "@/hooks/useRecentSearch"

import citySvg from "@/assets/emptyState/weather-report.svg"
import useFavorites from "@/hooks/useFavorites"
import { WEATHER_TYPES } from "@/constants/weathersType"
import { WEATHER_IMAGES } from "@/constants/weatherImages"
// import { dummyWeatherData } from "@/constants/dummyWeatherData"
import CurrentWeather from "@/components/card/CurrentWeather"
import WeatherAlert from "@/components/card/WeatherAlert.tsx";
import HourlyForecast from "@/components/card/HourlyForecast"
import DailyForecast from "@/components/card/DailyForecast"
import AirQuality from "@/components/card/AirQuality"
import WeatherStats from "@/components/card/WeatherStats"
import SunMoon from "@/components/card/SunMoon"
import WeatherDetailsDrawer from "@/components/drawer/WeatherDetailsDrawer"
import type { WeatherAlertType, WeatherType } from "@/types/types"
import WeatherAlertDrawer from "@/components/drawer/WeatherAlertDrawer"
import CurrentWeatherSkeleton from "@/components/skeletons/CurrentWeatherSkeleton"
import HourlyForecastSkeleton from "@/components/skeletons/HourlyForecastSkeleton"
import DailyForecastSkeleton from "@/components/skeletons/DailyForecastSkeleton"
import WeatherError from "@/components/errors/WeatherError"
import CityNotFound from "@/components/errors/CityNotFound"
import { Heart, MapPin } from "lucide-react"
import useCurrentLocation from "@/hooks/useCurrentLocation"
import LocationError from "@/components/errors/LocationError"  
import FavoritesDrawer from "@/components/drawer/FavoritesListDrawer"
import { Button } from "@/components/ui/button"
import WeatherStatsSkeleton from "@/components/skeletons/WeatherStatsSkeleton"

// const {currentWeather} = dummyWeatherData;

const {
  dayDefault,
  dayClear,
  nightClear,
  dayCloudy,
  nightCloudy,
  dayRain,
  nightRain,
  daySnow,
  nightSnow,
  dayStrom,
  nightStrom,
  dayDust,
  nightDust,
  dayFog,
  nightFog,
} = WEATHER_IMAGES;

const Home = () => {

  // states
  const [city, setCity] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<string | null>(null);
  const [locationError, setlocationError] = useState<string | null>(null);
  const [locationData, setLocationData] = useState<boolean>(); 
  const [loading, setLoading] = useState<boolean>(); 
  const [focusSearch, setFocusSearch] = useState(false);
  // const [isCached, setIsCached] = useState<boolean>(); 
   
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<WeatherAlertType | null>(null);
  const [alertDrawerOpen, setAlertDrawerOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedHour, setSelectedHour] = useState<any>(null);
  const [selectedDay, setSelectedDay] = useState<any>(null);

  // hooks
  const { favorites, isFavorite, toggleFavorite, removeFavorite } = useFavorites();
  const { recentSearches, addRecentSearch } = useRecentSearch();
  const { getCurrentLocation } = useCurrentLocation();
  const { 
    weatherData, setWeatherData, 
    // lastWeather, setLastWeather 
  } =  useWeatherContext();
  const [data, setData] = useState<any>(weatherData);

  useEffect(() => {
    setData(weatherData);    
    // setData(lastWeather[0].data);     
  }, [weatherData]);   

  // console.log("cache -> ", isCached);
  // console.log("city -> ", city); 
  // console.log("data -> ", data);
  // console.log("Weatherdata -> ", weatherData); 
  // console.log("last weather -> ", lastWeather); 

  const findType = (text: string): string => {
    for (const type of Object.keys(WEATHER_TYPES) as Array<
      keyof typeof WEATHER_TYPES
    >) {
      for (const t of WEATHER_TYPES[type]) {
        if (text.includes(t.toLowerCase())) {
          return type;
        }
      }
    }

    return "default";
  };

  function showWeatherImg(text: string, day: number) {
    let type:string = findType(text.toLowerCase());
    // console.log(type);
    switch (type.toLowerCase()) {
      case "clear":
        return day ? dayClear : nightClear;
      case "cloudy":
        return day ? dayCloudy : nightCloudy;
      case "rain":
        return day ? dayRain : nightRain;
      case "strom":
        return day ? dayStrom : nightStrom;
      case "snow":
        return day ? daySnow : nightSnow;
      case "fog":
        return day ? dayFog : nightFog;
      case "dust":
        return day ? dayDust : nightDust;
      default:
        return dayDefault;
    }
  }

  // function showAgoTime(date: string | number) {
  //   const now = new Date(Date.now());
  //   const oldDate = new Date(date);

  //   const s = oldDate.getTime() / 1000;
  //   const m = Math.floor(s / 60);
  //   const h = Math.floor(m / 60);
  //   const d = Math.floor(h / 24);

  //   const s2 = now.getTime() / 1000;
  //   const m2 = Math.floor(s2 / 60);
  //   const h2 = Math.floor(m2 / 60);
  //   const d2 = Math.floor(h2 / 24);

  //   let agoTime: number | string;
  //   let min = m2 - m;
  //   let hr = h2 - h;
  //   let day = d2 - d;

  //   // console.log(`min ${min}`);
  //   // console.log(`hr ${hr}`);
  //   // console.log("day", day);

  //   if (min < 60) {
  //     agoTime = min;
  //     return agoTime > 1
  //       ? `${agoTime} mins ago`
  //       : agoTime > 0
  //       ? `${agoTime} min ago`
  //       : `Just now`;
  //   } else if (hr < 24) {
  //     agoTime = hr;
  //     return agoTime > 1 ? `${agoTime} hours ago` : `${agoTime} hour ago`;
  //   } else {
  //     agoTime = day;
  //     return agoTime > 1 ? `${agoTime} days ago` : `${agoTime} day ago`;
  //   }
  // }
  
  const handleSubmit = async (input: string) => {
    if (!input || input.trim() == "") {
      return toast.error("Search for a city");
    }  

    if(city && input.trim() === city) {
      if (error) toast.error(error);      
      return
    };

    try {      
      setLoading(true);
      setError(null);
      setErrorType(null);
      setLocationData(false);
      setlocationError(null);      
      setCity(input.trim()); 
      const res: WeatherType = await getWeatherInfo(input);
      addRecentSearch(res?.location?.name.trim());
      // console.log(res);
      setWeatherData(res);       
      // setIsCached(false);
      // if(res?.location?.name){
      //   setLastWeather((prev)=>{
      //   const filtred = prev.filter((p) => p.city !== res?.location?.name);   
      //   return [
      //     {
      //       city: res?.location?.name,
      //       data: res,
      //     },
      //     ...filtred,
      //   ].slice(0, 10); 
      // })} 
      toast.success("Data fetched successfully");
    } catch (error) {             
      // setIsCached(true);
      // const c:Record<string, string|object> = lastWeather.find(
      //   (c) => c?.city.toLowerCase() === city.toLowerCase()
      // );
      // setWeatherData(c ? c.data : {});
     if (error instanceof Error) {
      if (error.cause === 400) {
        setErrorType("city-not-found");
      } else {
        setErrorType("api-error");
      }
      setError(error.message);
       toast.error(error.message);
     } else {
       toast.error("Something went wrong");
       setError("Something went wrong");
     }
    } finally {
      setLoading(false);
    }
  };

  const handleLocation = async () => {
    if (locationData) {
      if (error) toast.error(error);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      setErrorType(null);
      setlocationError(null);
      const location = await getCurrentLocation();
      const { lat, lng } = location.coords;
      const weather: WeatherType = await getWeatherByCoordinates(lat, lng);
      setLocationData(true);
      setCity(weather?.location.name.trim());
      addRecentSearch(weather?.location?.name.trim());
      setWeatherData(weather);
      toast.success("Data fetched successfully");
    } catch (error) {
      setLocationData(false);
      setCity("");      

      if (
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof error.message === "string"
      ) {
        if ("code" in error && typeof error.code === "number") {
          if (error.code === 400) {
            setErrorType("city-not-found");
          } else {
            setErrorType("api-error");
          }
        }
        setError(error.message);
        toast.error(error.message);
      } else {
        setlocationError("Something went wrong");
        setError("Something went wrong");
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }; 

  return (
    <div className="w-full">

      {/* Header */}
      <div className="p-5 flex items-center gap-5 justify-end">
        {/* Dark/Light Mode */}
        <ModeToggle />

        {/* Use my location */}
        <Button variant="ghost" size="icon" onClick={handleLocation}>
          <MapPin className="h-5 w-5 cursor-pointer" />
        </Button>

        {/* My favorites */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setFavoritesDrawerOpen(true);
            setFocusSearch(false);
          }}
        >
          <Heart className="h-5 w-5" />
        </Button>
      </div>

      {/* Body */}

      {/* Heading */}
      <h1 className="text-5xl text-center">Weather App</h1>

      <div className="md:mx-[10%] lg:mx-[15%] my-7 flex flex-col gap-5">

        {/* Favorite cities Drawer */}
        {favoritesDrawerOpen && (
          <FavoritesDrawer
            open={favoritesDrawerOpen}
            onOpenChange={setFavoritesDrawerOpen}
            favorites={favorites}
            onRemoveCity={removeFavorite}
            onSelectCity={(city) => {
              handleSubmit(city);
            }}
            onSearch={() => {
              // search input focus
              setFocusSearch(true);
            }}
          />
        )}

        {/* Search bar */}
        <SearchBar
          handleSubmit={handleSubmit}
          city={city}
          focusSearch={focusSearch}
        />
        <>
          {loading ? (
            <>
              <CurrentWeatherSkeleton />
              <HourlyForecastSkeleton />
              <DailyForecastSkeleton />
              <WeatherStatsSkeleton />
            </>
          ) : errorType === "city-not-found" ? (
            <CityNotFound city={city} onTryAgain={() => setErrorType(null)} />
          ) : errorType === "api-error" ? (
            <WeatherError onRetry={() => handleSubmit(city)} />
          ) : locationError ? (
            <LocationError message={locationError} onRetry={handleLocation} />
          ) : Object.entries(data).length > 0 ? (
            <>
              {/*Cached Weather*/}
              {/* {isCached && (
                <p className="px-5 text-sm text-center">
                  Showing last fetched weather data (last updated :{" "}
                  {new Date(data?.current?.last_updated).toLocaleTimeString(
                    [],
                    { timeStyle: "short" }
                  )}
                  )
                </p>
              )} */}

              {/*Current Weather*/}
              <CurrentWeather
                location={data?.location}
                current={data?.current}
                backgroundImage={
                  data?.current?.condition &&
                  showWeatherImg(
                    data?.current?.condition?.text,
                    data?.current?.is_day
                  )
                }
                isFavorite={isFavorite(data?.location.name)}
                onFavorite={() => toggleFavorite(data?.location.name)}
              />

              {/* Weather Alert  */}
              <WeatherAlert
                alerts={data.alerts.alert}
                onViewDetails={(alert) => {
                  setSelectedAlert(alert);
                  setAlertDrawerOpen(true);
                }}
              />
              {/*Hourly Forecast*/}
              <HourlyForecast
                forecastDays={data.forecast.forecastday}
                // currentEpoch={data.location.localtime_epoch}
                onHourClick={(hour) => {
                  setSelectedHour(hour);
                  setSelectedDay(null);
                  setDrawerOpen(true);
                }}
              />
              {/*Daily Forecast*/}
              <DailyForecast
                forecastDays={data.forecast.forecastday}
                onDayClick={(day) => {
                  setSelectedDay(day);
                  setSelectedHour(null);
                  setDrawerOpen(true);
                }}
              />

              {/*Air Qaulity*/}
              <AirQuality airQuality={data.current.air_quality} />

              {/*Weather Stats*/}
              <WeatherStats
                data={{
                  humidity: data.current.humidity,
                  visibilityKm: data.current.vis_km,
                  pressureMb: data.current.pressure_mb,
                  feelslikeC: data.current.feelslike_c,
                  dewpointC: data.current.dewpoint_c,
                  windKph: data.current.wind_kph,
                  windDir: data.current.wind_dir,
                  uv: data.current.uv,
                  chanceOfRain: data.current.chance_of_rain,
                }}
              />

              {/*Sun Moon*/}
              <SunMoon
                data={{
                  sunrise: data?.forecast?.forecastday[0]?.astro?.sunrise,
                  sunset: data?.forecast?.forecastday[0]?.astro?.sunset,
                  moonrise: data?.forecast?.forecastday[0]?.astro?.moonrise,
                  moonset: data?.forecast?.forecastday[0]?.astro?.moonset,
                  moonPhase:
                    data?.forecast?.forecastday[0]?.astro?.moon_phase,
                  moonIllumination:
                    data?.forecast?.forecastday[0]?.astro?.moon_illumination,
                }}
              />

              {/*Weather Alert Drawer*/}
              <WeatherAlertDrawer
                alert={selectedAlert}
                open={alertDrawerOpen}
                onOpenChange={setAlertDrawerOpen}
              />
              {/*Weather Details Drawer*/}
              <WeatherDetailsDrawer
                open={drawerOpen}
                onOpenChange={setDrawerOpen}
                selectedHour={selectedHour}
                selectedDay={selectedDay}
              />
            </>
          ) : (
            <>
              <section className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-4 pb-10 pt-6 sm:pt-10">
                {/* Small badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  Weather at your fingertips
                </div>

                {/* Heading */}
                <div className="text-center">
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Know what's happening outside.
                  </h2>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
                    Search a city to get current weather, forecasts, air
                    quality and weather alerts.
                  </p>
                </div>

                {/* Illustration */}
                <div className="relative my-7 w-full max-w-[280px] sm:my-8 sm:max-w-[330px]">
                  {/* Glow */}
                  <div className="absolute inset-10 -z-10 rounded-full bg-primary/10 blur-3xl" />

                  <img
                    src={citySvg}
                    alt="Search for a city"
                    className="h-auto w-full object-contain drop-shadow-xl"
                  />
                </div>

                {/* Location CTA */}
                <Button
                  onClick={handleLocation}
                  className="
                  h-11 rounded-full px-5
                  shadow-lg shadow-primary/10
                  transition-all duration-200
                  hover:-translate-y-0.5 hover:shadow-xl
                "
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  Use my location
                </Button>

                {/* Search hint */}
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-px w-8 bg-border" />
                  <span>or search above</span>
                  <span className="h-px w-8 bg-border" />
                </div>

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="mt-5 w-full">
                    <div className="flex flex-wrap justify-center gap-2">
                      {recentSearches.map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => handleSubmit(city)}
                          className="
                          group inline-flex items-center gap-2
                          rounded-full border border-border/50
                          bg-background/50 px-3.5 py-2
                          text-sm font-medium
                          shadow-sm backdrop-blur-md
                          transition-all duration-200
                          hover:-translate-y-0.5
                          hover:border-primary/30
                          hover:bg-primary/5
                          hover:shadow-md
                        "
                        >
                          <MapPin
                            className="
                            h-3.5 w-3.5
                            text-muted-foreground
                            transition-colors
                            group-hover:text-primary
                          "
                          />

                          <span className="max-w-[130px] truncate">
                            {city}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </>
          )}
          <small className="w-full text-center mt-auto">
            &copy; {new Date().getFullYear()} RAJAT. All rights reserved.
          </small>
        </>
      </div>
    </div>
  );
}

export default Home