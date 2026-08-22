import { Heart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

type EmptyFavoritesProps = {
  onSearch?: () => void;
};

const EmptyFavorites = ({ onSearch }: EmptyFavoritesProps) => {
  return (
    <div className="flex min-h-[280px] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border bg-card/80 p-6 text-center shadow-sm backdrop-blur-xl">
        {/* Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/10">
          <Heart className="h-7 w-7 text-pink-500" />
        </div>

        {/* Heading */}
        <h2 className="mt-4 text-lg font-semibold">No favorite cities yet</h2>

        {/* Description */}
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Save your favorite
          cities to quickly check their weather whenever you want.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Search for a city and tap ❤️ to save it here.
        </p>

        {/* Action */}
        {onSearch && (
          <Button onClick={onSearch} className="mt-5 gap-2 rounded-xl">
            <Search className="h-4 w-4" />
            Find a City
          </Button>
        )}
      </div>
    </div>
  );
};

export default EmptyFavorites;
