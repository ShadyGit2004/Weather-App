import { InfoIcon, MapPinOff, RefreshCw } from "lucide-react";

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
    <div className="flex min-h-70 items-center justify-center px-4 py-4">
      <div className="w-full max-w-md rounded-3xl border bg-card/80 p-6 text-center shadow-sm backdrop-blur-xl sm:p-7">
        {/* Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
          <MapPinOff className="h-7 w-7 text-muted-foreground" />
        </div>

        {/* Title */}
        <h2 className="mt-4 text-lg font-semibold">
          Unable to get your location
        </h2>

        {/* Error */}
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {message}
        </p>

        {/* Instructions */}
        <div className="mt-4 rounded-2xl border bg-muted/40 p-3.5 text-left">
          <p className="text-xs font-medium">To enable location:</p>

          <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
            Click the Info <InfoIcon className="h-2.5 w-2.5 mb-0.5 inline" /> icon in
            your browser's address bar → Location → Allow, then try again.
          </p>
        </div>

        {/* Retry */}
        {onRetry && (
          <Button
            onClick={onRetry}
            className="mt-5 w-full gap-2 rounded-xl sm:w-auto"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}

        {/* Manual search hint */}
        <p className="mt-4 text-xs text-muted-foreground">
          Or search for a city manually using the search bar above.
        </p>
      </div>
    </div>
  );
};

export default LocationError;


