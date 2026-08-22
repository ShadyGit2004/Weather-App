import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type WeatherErrorProps = {
  message?: string;
  onRetry?: () => void;
};

const WeatherError = ({
  message = "We couldn't load the weather right now.",
  onRetry,
}: WeatherErrorProps) => {
  return (
    <div className="flex min-h-[280px] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border bg-card/80 p-6 text-center shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10">
          <AlertCircle className="h-7 w-7 text-destructive" />
        </div>

        <h2 className="mt-4 text-lg font-semibold">Couldn't load weather</h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {message}
        </p>

        {onRetry && (
          <Button onClick={onRetry} className="mt-5 gap-2 rounded-xl">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
};

export default WeatherError;
