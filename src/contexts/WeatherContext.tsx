import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

  // const data = {
  //   location: {
  //     name: "",
  //     region: "",
  //     country: "",
  //   },
  //   tempC: 0,
  //   isDay: 0,
  //   condition: {
  //     text: "",
  //     icon: "",
  //   },
  //   humidity: 0,
  //   cloud: 0,
  //   feelslikeC: 0,
  //   windKph: 0,
  //   uv: 0,
  //   visibilityKm: 0,
  //   windDir: "",
  //   chanceOfSnow:0,
  //   chanceOfRain:0,
  //   lastUpdated: "",
  // };

  type initType = {
    weatherData: object;
    setWeatherData: Dispatch<SetStateAction<object>>;

    recentSearches: string[];
    setRecentSearches: Dispatch<SetStateAction<string[]>>;

    favorites: string[];
    setFavorites: Dispatch<SetStateAction<string[]>>;

    lastWeather: object[];
    setLastWeather: Dispatch<SetStateAction<object[]>>;
  };

  const init:initType = {
    // weatherData: data,
    weatherData: {},
    setWeatherData: () => null,
    recentSearches: [],
    setRecentSearches: () => null,
    favorites: [],
    setFavorites: () => null,
    lastWeather: [],
    setLastWeather: () => null,
  };

  function getLocalStorage<T>(key: string, fallback: T): T {
    const value = localStorage.getItem(key);

    if (!value) return fallback;

    try {
      return JSON.parse(value) as T;
    } catch {
      localStorage.removeItem(key);
      return fallback;
    }
  }

export const WeatherDataContext = createContext(init);
// export const WeatherDataContext = createContext(null);

const WeatherContext = ({ children }: { children: ReactNode }) => {
  function useSyncLocalStorage<T>(key: string, value: T) {
    useEffect(() => {
      localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);
  }

  // const [weatherData, setWeatherData] = useState(data);
  const [weatherData, setWeatherData] = useState<object>({});

  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    getLocalStorage<string[]>("recentSearches", [])
  );

  const [favorites, setFavorites] = useState<string[]>(() =>
    getLocalStorage<string[]>("favorites", [])
  );

  const [lastWeather, setLastWeather] = useState<object[]>(() =>
    getLocalStorage<object[]>("lastWeather", [])
  );

  useSyncLocalStorage("recentSearches", recentSearches);
  useSyncLocalStorage("favorites", favorites);
  useSyncLocalStorage("lastWeather", lastWeather);

  const value = {
    weatherData,
    setWeatherData,
    recentSearches,
    setRecentSearches,
    favorites,
    setFavorites,
    lastWeather,
    setLastWeather,
  };

  return (
    <WeatherDataContext.Provider value={value}>
      {children}
    </WeatherDataContext.Provider>
  );
};

export default WeatherContext

export const useWeatherContext = () => {
  const context = useContext(WeatherDataContext)

  if (context === undefined)
    throw new Error("useWeatherContext must be used within a weatherContext")

  return context
}