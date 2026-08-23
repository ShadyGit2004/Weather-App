import { useWeatherContext } from "@/contexts/WeatherContext";

const MAX = 5;

const useRecentSearch = () => {
 
  const { recentSearches, setRecentSearches } = useWeatherContext();   

  function addRecentSearch(city: string) {
    setRecentSearches(prev =>{
        // Remove if already exists
        const filtered = prev.filter(p => p.toLowerCase() !== city.toLowerCase())
        // Add to front and keep only MAX items
        return [city, ...filtered].slice(0, MAX)
    });
  } 

  function removeRecentSearch(city: string){
    setRecentSearches((prev)=>(prev.filter(p=>p !== city)))
  }

  function clearRecentSearches() {
    console.log('removed')
    localStorage.removeItem("recentSearches")
    setRecentSearches([]);
  }

  return ({    
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,    
  })
}

export default useRecentSearch