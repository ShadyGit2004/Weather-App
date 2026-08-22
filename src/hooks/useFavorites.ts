import { useWeatherContext } from "@/contexts/WeatherContext"

const useFavorites = () => {
  const {favorites, setFavorites} = useWeatherContext();
  
  function toggleFavorite(city: string){     
    setFavorites((prev) => {
        if(prev.includes(city)) {
            return prev.filter((c) => c !== city)
        }
        return [city, ...prev]
    })
  }

  function isFavorite(city: string) {
    return favorites.includes(city); 
  }

  function removeFavorite(city: string){
    setFavorites((prev) => prev.filter(c => c !== city))
  }

  function clearFavorites(){
    localStorage.setItem("favorites", "[]")
    setFavorites([])
  }

  return ({
    favorites,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearFavorites
  })
}

export default useFavorites