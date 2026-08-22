import {
  AlertTriangle,
  ChevronRight,
  Clock,
  MapPin,
  ShieldAlert,
} from "lucide-react";

import type { WeatherAlertType } from "@/types/types";

type WeatherAlertProps = {
  alerts: WeatherAlertType[];
  onViewDetails?: (alert: WeatherAlertType) => void;
};

const WeatherAlert = ({ alerts, onViewDetails }: WeatherAlertProps) => {
  if (!alerts || alerts.length === 0) {
    return null;
  }

  const mainAlert = alerts[0];

  const getSeverityStyle = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "severe":
        return {
          wrapper: "border-red-500/30 bg-red-500/10",
          icon: "bg-red-500/15 text-red-500",
          badge: "bg-red-500/15 text-red-500",
        };

      case "moderate":
        return {
          wrapper: "border-orange-500/30 bg-orange-500/10",
          icon: "bg-orange-500/15 text-orange-500",
          badge: "bg-orange-500/15 text-orange-500",
        };

      case "minor":
        return {
          wrapper: "border-yellow-500/30 bg-yellow-500/10",
          icon: "bg-yellow-500/15 text-yellow-500",
          badge: "bg-yellow-500/15 text-yellow-500",
        };

      default:
        return {
          wrapper: "border-blue-500/30 bg-blue-500/10",
          icon: "bg-blue-500/15 text-blue-500",
          badge: "bg-blue-500/15 text-blue-500",
        };
    }
  };

  const severityStyle = getSeverityStyle(mainAlert.severity);

  return (
    <section
      className={`overflow-hidden rounded-3xl border backdrop-blur-xl ${severityStyle.wrapper}`}
    >
      {/* Main Alert */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          {/* Icon */}
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${severityStyle.icon}`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            {/* Label */}
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-wider">
                Weather Alert
              </p>

              {alerts.length > 1 && (
                <span className="rounded-full bg-background/40 px-2 py-0.5 text-[10px] font-semibold">
                  +{alerts.length - 1} more
                </span>
              )}
            </div>

            {/* Event */}
            <h3 className="mt-1 text-base font-semibold sm:text-lg">
              {mainAlert.event}
            </h3>

            {/* Headline */}
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {mainAlert.headline}
            </p>

            {/* Meta */}
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                <span>{mainAlert.areas}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span>Until {mainAlert.expires}</span>
              </div>
            </div>

            {/* Badges */}
            <div className="mt-3 flex flex-wrap gap-2">
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${severityStyle.badge}`}
              >
                {mainAlert.severity}
              </span>

              <span className="rounded-full bg-background/40 px-2.5 py-1 text-[11px] font-medium">
                {mainAlert.urgency}
              </span>

              <span className="rounded-full bg-background/40 px-2.5 py-1 text-[11px] font-medium">
                {mainAlert.certainty}
              </span>
            </div>
          </div>

          {/* Details button */}
          <button
            onClick={() => onViewDetails?.(mainAlert)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/50 bg-background/30 transition hover:bg-background/70"
            aria-label="View alert details"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom information */}
      <div className="border-t border-border/20 bg-background/10 px-4 py-3 sm:px-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldAlert className="h-3.5 w-3.5" />

            <span>
              {mainAlert.category} · {mainAlert.msgtype}
            </span>
          </div>

          <button
            onClick={() => onViewDetails?.(mainAlert)}
            className="w-fit text-xs font-semibold underline-offset-4 hover:underline"
          >
            View full details
          </button>
        </div>
      </div>
    </section>
  );
};

export default WeatherAlert;
