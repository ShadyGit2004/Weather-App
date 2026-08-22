// import { Button } from "@/components/ui/button"
// import { autoSearch } from "@/services/weatherService.ts"
// import { useEffect, useRef, useState } from "react"

// import {
//   Command,
//   CommandEmpty,
//   CommandGroup,
//   CommandInput,
//   CommandItem,
//   CommandList,
// } from "@/components/ui/command";

// import { Spinner } from "../ui/spinner"
// import { toast } from "sonner"
// import { Search, Trash2, X, History } from "lucide-react"
// import type { suggestionsType } from "@/types/types";

// import useRecentSearch from "@/hooks/useRecentSearch";
// import useDebounce from "@/hooks/useDebounce";

// export function SearchBar({handleSubmit}) {

//   const [input, setInput] = useState<string>("");
//   const [loading, setLoading] = useState<boolean>(false);
//   const [suggestions, setSuggestions] = useState<suggestionsType[]>([]);  

//   const commandRef = useRef<HTMLDivElement>(null);
//   const [showDropdown, setShowDropdown] = useState(false);   

//   const {recentSearches, removeRecentSearch, clearRecentSearches} = useRecentSearch();

//   const debouncedValue = useDebounce(input, 700);
  
//   useEffect(() => {
//     if (debouncedValue.trim() === "") {
//       setSuggestions([]);
//       return;
//     }

//     async function searchCity() {
//       setLoading(true);
//       try {
//         const res = await autoSearch(debouncedValue);
//         setSuggestions(res);
//         // setSuggestions([
//         //   { name: "Pilani", region: "Rajasthan", country: "inida" },
//         //   { name: "zimbabew", region: "norway", country: "indonasia" },
//         //   { name: "Pataya", region: "peru", country: "coloumbia" },
//         // ]);
//       } catch (e) {
//         toast.error(`${e.message}`);
//       } finally {
//         setLoading(false);
//       }
//     }
//     searchCity();    
//   }, [debouncedValue]);
  
//   useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (
//         commandRef.current &&
//         !commandRef.current.contains(event.target as Node)
//       ) {
//         setShowDropdown(false);
//       }
//     }

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []); 

//   return (
//     <div className="flex gap-2" ref={commandRef}>
//       <Command shouldFilter={false}>
//         <CommandInput
//           onFocus={() => recentSearches.length > 0 && setShowDropdown(true)}
//           id="input-button-group"
//           placeholder="Type to search..."
//           value={input}
//           onValueChange={(v) => setInput(v)}
//           required
//         />
//         <CommandList>
//           {showDropdown && input.trim() == "" &&
//           <>
//             {recentSearches.length === 0 ? (
//               <div className="flex flex-col items-center justify-center px-4 py-8 text-center">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
//                   <History className="h-5 w-5 text-muted-foreground" />
//                 </div>

//                 <p className="mt-3 text-sm font-medium">No recent searches</p>

//                 <p className="mt-1 text-xs text-muted-foreground">
//                   Cities you search for will appear here.
//                 </p>
//               </div>
//             ) : (
//               <CommandGroup heading="Recent Searchs" className="relative">
//                 {recentSearches?.map((s: string, idx: number) => (
//                   <div className="relative" key={idx}>
//                     <CommandItem
//                       key={s}
//                       className="w-[95%]"
//                       value={s.toLowerCase()}
//                       onSelect={() => {
//                         handleSubmit(s);
//                         setShowDropdown(false);
//                         setInput("");
//                       }}
//                     >
//                       {s}
//                     </CommandItem>
//                     <X
//                       key={idx}
//                       className="absolute top-2 right-1 cursor-pointer"
//                       size={15}
//                       color="grey"
//                       onClick={() => removeRecentSearch(s)}
//                     />
//                   </div>
//                 ))}
//                 <Trash2
//                   className="absolute top-2.5 right-2 cursor-pointer"
//                   size={15}
//                   color="grey"
//                   onClick={clearRecentSearches}
//                 />
//               </CommandGroup>
//             )}
//           </>
//           }

//           {loading && input.trim() !== "" ? (
//             <CommandEmpty>
//               <Spinner className="inline-flex items-center justify-center" />
//             </CommandEmpty>
//           ) : input.trim() != "" && suggestions.length > 0 ? (
//             <CommandGroup heading="Suggestions">
//               {suggestions?.map((s, idx) => (
//                 <CommandItem
//                   key={idx}
//                   value={s.name}
//                   onSelect={() => {
//                     handleSubmit(s.name);
//                     setShowDropdown(false);
//                     setInput("");
//                   }}
//                 >
//                   {s?.name}, {s?.region} ({s?.country})
//                 </CommandItem>
//               ))}
//             </CommandGroup>
//           ) : (
//             input.trim() != "" && <CommandEmpty>No results found.</CommandEmpty>
//           )}
//         </CommandList>
//       </Command>

//       <Button
//         disabled={input.trim() == ""}
//         onClick={() => {
//           handleSubmit(input);
//           setInput("");
//           setShowDropdown(false);
//         }}
//         className="cursor-pointer"
//         variant="outline"
//       >
//         <Search /> Search
//       </Button>
//     </div>
//   );
// }


// gpt made 

import { Button } from "@/components/ui/button";
import { autoSearch } from "@/services/weatherService.ts";
import { useEffect, useRef, useState } from "react";

import {
  Command,
  // CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import { Spinner } from "../ui/spinner";
import { toast } from "sonner";
import { Search, X, History, MapPin } from "lucide-react";

import type { suggestionsType } from "@/types/types";

type SearchBarProps = {
  handleSubmit: (city: string) => void;
};

import useRecentSearch from "@/hooks/useRecentSearch";
import useDebounce from "@/hooks/useDebounce";

export function SearchBar({ handleSubmit }: SearchBarProps) {

  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<suggestionsType[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const commandRef = useRef<HTMLDivElement>(null);

  const { recentSearches, removeRecentSearch, clearRecentSearches } =
    useRecentSearch();

  const debouncedValue = useDebounce(input, 700);

  useEffect(() => {
    if (debouncedValue.trim() === "") {
      setSuggestions([]);
      return;
    }

    async function searchCity() {
      setLoading(true);

      try {
        const res = await autoSearch(debouncedValue);
        setSuggestions(res);
      } catch (e) {
        if(e instanceof Error) toast.error(e.message);
      } finally {
        setLoading(false);
      }
    }

    searchCity();
  }, [debouncedValue]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        commandRef.current &&
        !commandRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectCity = (city: string) => {
    handleSubmit(city);
    setShowDropdown(false);
    // setInput("");
  };

  return (
    <div
      ref={commandRef}
      className="relative p-4 z-50 flex h-auto w-full flex-col gap-2 sm:flex-row"
    >
      {/* Search */}
      <div className="relative min-w-0 flex-1">
        <Command
          shouldFilter={false}
          className="w-full overflow-visible rounded-2xl border bg-background shadow-sm"
        >
          <CommandInput
            placeholder="Search a city..."
            value={input}
            onFocus={() => setShowDropdown(true)}
            onValueChange={(value) => {
              setInput(value);
              setShowDropdown(true);
            }}
            className="h-12"
          />

          {/* DROPDOWN */}
          {showDropdown && (
            <div
              className="
              absolute
              left-0
              right-0
              top-27
              sm:top-[calc(100%+8px)]
              z-50
              rounded-2xl
              border
              bg-background
              p-1
              shadow-2xl
            "
            >
              <CommandList className="max-h-80 overflow-y-auto">
                {/* Recent */}
                {input.trim() === "" && recentSearches.length > 0 && (
                  <CommandGroup
                    heading={
                      <div className="flex items-center justify-between px-1">
                        <span>Recent searches</span>

                        <button
                          type="button"
                          onClick={clearRecentSearches}
                          className="text-xs text-muted-foreground hover:text-destructive"
                        >
                          Clear
                          {/* <Trash2 className="h-4 w-3 inline ml-1"/> */}
                        </button>
                      </div>
                    }
                  >
                    {recentSearches.map((city) => (
                      <CommandItem
                        key={city}
                        value={city}
                        onSelect={() => selectCity(city)}
                        className="my-1 min-h-11 rounded-xl"
                      >
                        <History className="mr-3 h-4 w-4 text-muted-foreground" />

                        <span className="flex-1 truncate">{city}</span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeRecentSearch(city);
                          }}
                          className="rounded-lg p-1.5 w-fit float-end hover:bg-black/20 cursor-pointer"
                        >
                          <X className="h-4 w-4 text-muted-foreground" />
                        </button>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}

                {/* Empty recent */}
                {input.trim() === "" && recentSearches.length === 0 && (
                  <div className="flex flex-col items-center py-8 text-center">
                    <History className="h-6 w-6 text-muted-foreground" />

                    <p className="mt-2 text-sm font-medium">
                      No recent searches
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Your searched cities will appear here.
                    </p>
                  </div>
                )}

                {/* Loading */}
                {loading && input.trim() !== "" && (
                  <div className="flex flex-col items-center py-8">
                    <Spinner />

                    <p className="mt-2 text-xs text-muted-foreground">
                      Finding cities...
                    </p>
                  </div>
                )}

                {/* Suggestions */}
                {!loading && input.trim() !== "" && suggestions.length > 0 && (
                  <CommandGroup heading="Locations">
                    {suggestions.map((city, index) => (
                      <CommandItem
                        key={`${city.name}-${index}`}
                        value={city.name}
                        onSelect={() => selectCity(city.name)}
                        className="my-1 min-h-12 rounded-xl"
                      >
                        <MapPin className="mr-3 h-4 w-4 text-primary" />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {city.name}
                          </p>

                          <p className="truncate text-xs text-muted-foreground">
                            {city.region}, {city.country}
                          </p>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}

                {/* No results */}
                {!loading &&
                  input.trim() !== "" &&
                  suggestions.length === 0 && (
                    <div className="py-8 text-center">
                      <Search className="mx-auto h-5 w-5 text-muted-foreground" />

                      <p className="mt-2 text-sm font-medium">No city found</p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Try another city name.
                      </p>
                    </div>
                  )}
              </CommandList>
            </div>
          )}
        </Command>
      </div>

      {/* Search button */}
      <Button
        disabled={!input.trim()}
        onClick={() => selectCity(input.trim())}
        className="h-12 w-full rounded-2xl sm:w-auto"
      >
        <Search className="mr-2 h-4 w-4" />
        Search
      </Button>
    </div>
  );
}