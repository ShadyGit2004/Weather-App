import { Heart, MapPin, Trash2, Search } from "lucide-react";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";

import { Button } from "@/components/ui/button";

type FavoritesDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  favorites: string[];

  onSelectCity: (city: string) => void;
  onRemoveCity: (city: string) => void;
  onSearch?: () => void;
};

const FavoritesDrawer = ({
  open,
  onOpenChange,
  favorites,
  onSelectCity,
  onRemoveCity,
  onSearch,
}: FavoritesDrawerProps) => {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="mx-auto max-h-[85vh] w-full max-w-2xl rounded-t-3xl">
        <div className="mx-auto w-full max-w-xl">
          {/* Header */}
          <DrawerHeader className="px-5 pb-4 pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/10">
                <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
              </div>

              <div>
                <DrawerTitle className="text-xl">My Favorites</DrawerTitle>

                <DrawerDescription>Your saved cities</DrawerDescription>
              </div>
            </div>
          </DrawerHeader>

          {/* Content */}
          <div className="max-h-[65vh] overflow-y-auto px-5 pb-8 scrollbar-none">
            {favorites.length === 0 ? (
              /* Empty State */
              <div className="flex min-h-65 flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-muted">
                  <Heart className="h-7 w-7 text-muted-foreground" />
                </div>

                <h3 className="mt-4 text-base font-semibold">
                  No favorite cities
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                  Search for a city and tap the heart icon to save it here for
                  quick access.
                </p>

                {onSearch && (
                  <Button
                    onClick={() => {
                      onSearch();
                      onOpenChange(false);
                    }}
                    className="mt-5 gap-2 rounded-xl"
                  >
                    <Search className="h-4 w-4" />
                    Find a City
                  </Button>
                )}
              </div>
            ) : (
              /* Favorites List */
              <div className="space-y-3">
                {favorites.map((city) => (
                  <div
                    key={city}
                    className="group flex items-center gap-3 rounded-2xl border bg-card/60 p-3 transition hover:bg-muted/50"
                  >
                    {/* City Icon */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>

                    {/* City */}
                    <button
                      onClick={() => {
                        onSelectCity(city);
                        onOpenChange(false);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="capitalize truncate text-sm font-semibold">
                        {city}
                      </p>

                      <p className="mt-0.5 text-xs text-muted-foreground">
                        View weather
                      </p>
                    </button>

                    {/* Remove */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onRemoveCity(city)}
                      className="shrink-0 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      aria-label={`Remove ${city} from favorites`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default FavoritesDrawer;