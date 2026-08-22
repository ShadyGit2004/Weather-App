import {
  AlertTriangle,
  CalendarClock,
  Clock,
  MapPin,
  ShieldAlert,
  Info,
} from "lucide-react";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";

import { Button } from "@/components/ui/button";

import type { WeatherAlertType } from "@/types/types";

type WeatherAlertDrawerProps = {
  alert: WeatherAlertType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const WeatherAlertDrawer = ({
  alert,
  open,
  onOpenChange,
}: WeatherAlertDrawerProps) => {
  if (!alert) return null;

  const getSeverityStyle = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "severe":
        return {
          color: "text-red-500",
          bg: "bg-red-500/10",
          border: "border-red-500/30",
        };

      case "moderate":
        return {
          color: "text-orange-500",
          bg: "bg-orange-500/10",
          border: "border-orange-500/30",
        };

      case "minor":
        return {
          color: "text-yellow-500",
          bg: "bg-yellow-500/10",
          border: "border-yellow-500/30",
        };

      default:
        return {
          color: "text-blue-500",
          bg: "bg-blue-500/10",
          border: "border-blue-500/30",
        };
    }
  };

  const severityStyle = getSeverityStyle(alert.severity);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-3xl overflow-y-auto">
          {/* Header */}
          <DrawerHeader className="text-left">
            <div
              className={`mb-4 flex items-start gap-3 rounded-2xl border p-4 ${severityStyle.bg} ${severityStyle.border}`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${severityStyle.bg}`}
              >
                <AlertTriangle className={`h-5 w-5 ${severityStyle.color}`} />
              </div>

              <div className="min-w-0 flex-1">
                <DrawerTitle className="text-lg sm:text-xl">
                  {alert.event}
                </DrawerTitle>

                <DrawerDescription className="mt-1">
                  {alert.headline}
                </DrawerDescription>
              </div>

              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${severityStyle.bg} ${severityStyle.color}`}
              >
                {alert.severity}
              </span>
            </div>
          </DrawerHeader>

          {/* Content */}
          <div className="max-h-[65vh] overflow-y-auto px-4 pb-4">
            {/* Quick info */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <InfoCard
                icon={<MapPin />}
                label="Affected Area"
                value={alert.areas}
              />

              <InfoCard
                icon={<Clock />}
                label="Urgency"
                value={alert.urgency}
              />

              <InfoCard
                icon={<ShieldAlert />}
                label="Certainty"
                value={alert.certainty}
              />

              <InfoCard
                icon={<Info />}
                label="Category"
                value={alert.category}
              />
            </div>

            {/* Timing */}
            <div className="mt-4 rounded-2xl border bg-muted/20 p-4">
              <div className="mb-3 flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-muted-foreground" />

                <h3 className="text-sm font-semibold">Alert Timing</h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <InfoRow label="Effective" value={alert.effective} />

                <InfoRow label="Expires" value={alert.expires} />
              </div>
            </div>

            {/* Description */}
            <div className="mt-4 rounded-2xl border bg-muted/20 p-4">
              <h3 className="mb-2 text-sm font-semibold">Description</h3>

              <p className="text-sm leading-6 text-muted-foreground">
                {alert.desc}
              </p>
            </div>

            {/* Instruction */}
            {alert.instruction && (
              <div className="mt-4 rounded-2xl border bg-muted/20 p-4">
                <h3 className="mb-2 text-sm font-semibold">
                  What should you do?
                </h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  {alert.instruction}
                </p>
              </div>
            )}

            {/* Note */}
            {alert.note && (
              <div className="mt-4 rounded-2xl border bg-muted/20 p-4">
                <h3 className="mb-2 text-sm font-semibold">Additional Note</h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  {alert.note}
                </p>
              </div>
            )}
          </div>

          <DrawerFooter>
            <DrawerClose>
              <Button variant="outline" className="w-full">
                Close
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

/* Small reusable components */

const InfoCard = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => {
  return (
    <div className="rounded-2xl border bg-muted/20 p-3">
      <div className="mb-2 flex items-center gap-2 text-muted-foreground">
        <span className="[&>svg]:h-4 [&>svg]:w-4">{icon}</span>

        <span className="text-xs">{label}</span>
      </div>

      <p className="break-words text-sm font-semibold">{value || "—"}</p>
    </div>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>

      <p className="mt-1 text-sm font-medium">{value || "—"}</p>
    </div>
  );
};

export default WeatherAlertDrawer;
