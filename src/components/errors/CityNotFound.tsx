import { MapPinOff, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

type CityNotFoundProps = {
  city?: string;
  onTryAgain?: () => void;
};

const CityNotFound = ({ city, onTryAgain }: CityNotFoundProps) => {
  return (
    <div className="flex min-h-[280px] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border bg-card/80 p-6 text-center shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
          <MapPinOff className="h-7 w-7 text-muted-foreground" />
        </div>

        <h2 className="mt-4 text-lg font-semibold">City not found</h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          We couldn't find{" "}
          {city && (
            <span className="font-medium text-foreground">"{city}"</span>
          )}{" "}
          in our weather database.
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          Try checking the spelling or search for another city.
        </p>

        {onTryAgain && (
          <Button
            variant="outline"
            onClick={onTryAgain}
            className="mt-5 gap-2 rounded-xl"
          >
            <Search className="h-4 w-4" />
            Search Again
          </Button>
        )}
      </div>
    </div>
  );
};

export default CityNotFound;
