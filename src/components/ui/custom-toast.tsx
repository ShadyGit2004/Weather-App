import { CloudRain, X } from "lucide-react";
import { toast } from "sonner";

type CustomToastProps = {
  title: string;
  description: string;
  icon?: React.ReactNode;
};

export const showWeatherToast = ({
  title,
  description,
  icon = <CloudRain className="h-5 w-5 text-primary" />,
}: CustomToastProps) => {
  toast.custom((t) => (
    <div className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-background/80 shadow-2xl backdrop-blur-xl">
      <div className="flex items-start gap-3 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{title}</p>

          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        </div>

        <button
          onClick={() => toast.dismiss(t)}
          className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="h-0.5 bg-primary/40" />
    </div>
  ));
};
