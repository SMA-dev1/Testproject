import { Camera, Radio, Volume2, Lock, Plane, Signal, BatteryMedium } from "lucide-react";
import { kindLabels, type Device } from "@/lib/devices";
import { cn } from "@/lib/utils";

const icons = {
  camera: Camera,
  sensor: Radio,
  speaker: Volume2,
  lock: Lock,
  drone: Plane,
};

type Props = {
  device: Device;
  selected?: boolean;
  onSelect?: (device: Device) => void;
};

export function DeviceCard({ device, selected, onSelect }: Props) {
  const Icon = icons[device.kind];

  return (
    <button
      type="button"
      onClick={() => onSelect?.(device)}
      className={cn(
        "group w-full rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary/60 hover:bg-secondary",
        selected && "border-primary bg-secondary ring-1 ring-primary/40",
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-primary",
            !device.online && "text-muted-foreground",
          )}
        >
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate font-medium text-foreground">{device.name}</p>
            <span
              className={cn(
                "size-2 shrink-0 rounded-full",
                device.online ? "bg-success" : "bg-destructive",
              )}
              style={device.online ? { animation: "pulse-ring 2s infinite" } : undefined}
            />
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {kindLabels[device.kind]} · {device.place} · {device.distance} m
          </p>
          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Signal className="size-3.5" /> {device.signal}%
            </span>
            <span
              className={cn(
                "flex items-center gap-1",
                device.battery < 20 && "text-destructive",
              )}
            >
              <BatteryMedium className="size-3.5" /> {device.battery}%
            </span>
            {device.recording && (
              <span className="ml-auto rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-destructive">
                REC
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}
