import { MapPinOff, RefreshCw, Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";

type LocationErrorProps = {
  message?: string;
  onRetry?: () => void;
};

const LocationError = ({
  message = "We couldn't access your current location.",
  onRetry,
}: LocationErrorProps) => {
  return (
    <div className="flex min-h-[280px] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border bg-card/80 p-6 text-center shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
          <MapPinOff className="h-7 w-7 text-muted-foreground" />
        </div>

        <h2 className="mt-4 text-lg font-semibold">Location unavailable</h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {message}
        </p>

        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          You can allow location access in your browser settings or search for a city manually.
        </p>

        <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
          {onRetry && (
            <Button onClick={onRetry} className="gap-2 rounded-xl">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          )}

            {/* have to remove because user can search from search bar */}
          <Button variant="outline" className="gap-2 rounded-xl">
            <Settings2 className="h-4 w-4" />
            Location Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LocationError;
