import { useRef, useState } from "react";
import { Video, Signal, BatteryMedium, Maximize2, Radio } from "lucide-react";
import type { Device } from "@/lib/devices";
import { cn } from "@/lib/utils";

type Props = {
  device: Device;
  selected?: boolean;
  onSelect?: (device: Device) => void;
};

/** Hover qilinganda 3D jonli preview ochiladigan kamera holati kartasi. */
export function CameraStatusCard({ device, selected, onSelect }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hover, setHover] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 14).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const reset = () => {
    setHover(false);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={reset}
      onClick={() => onSelect?.(device)}
      style={{ perspective: "1000px" }}
      className="group block w-full text-left [--rx:0deg] [--ry:0deg] [--mx:50%] [--my:50%]"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform",
          "[transform:rotateX(var(--rx))_rotateY(var(--ry))]",
          "group-hover:border-primary/60 group-hover:shadow-[0_25px_60px_-25px_oklch(0.78_0.15_190/0.55)]",
          selected && "border-primary ring-1 ring-primary/40",
        )}
      >
        {/* Jonli preview oynasi */}
        <div className="relative aspect-video overflow-hidden bg-background">
          <div
            aria-hidden
            className="absolute inset-0 opacity-70 transition-transform duration-500 group-hover:scale-105"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 110%, oklch(0.78 0.15 190 / 0.28), transparent 60%), linear-gradient(160deg, oklch(0.24 0.03 240), oklch(0.16 0.02 250))",
            }}
          />
          {/* FOV konusi */}
          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 h-full w-[120%] -translate-x-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "conic-gradient(from 200deg at 50% 100%, transparent 0deg, oklch(0.78 0.15 190 / 0.22) 20deg, transparent 60deg)",
            }}
          />
          {/* Skan chizig'i */}
          <div
            aria-hidden
            className="absolute inset-x-0 h-px bg-primary/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ animation: "scan-line 2.6s linear infinite" }}
          />
          {/* Grid */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.78 0.15 190 / 0.25) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.15 190 / 0.25) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          {/* Sichqoncha nuri */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(150px circle at var(--mx) var(--my), oklch(0.9 0.12 190 / 0.22), transparent 70%)",
            }}
          />

          {/* Ustki qatlam — 3D chuqurlik */}
          <div
            className="absolute inset-0 flex flex-col justify-between p-3 transition-transform duration-300"
            style={{ transform: hover ? "translateZ(50px)" : "translateZ(0)", transformStyle: "preserve-3d" }}
          >
            <div className="flex items-start justify-between">
              <span className="flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground backdrop-blur">
                <Video className="size-3 text-primary" /> {device.place}
              </span>
              {device.recording ? (
                <span className="flex items-center gap-1.5 rounded-full bg-destructive/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-destructive backdrop-blur">
                  <span className="size-1.5 rounded-full bg-destructive" style={{ animation: "pulse-ring 1.6s infinite" }} />
                  REC
                </span>
              ) : (
                <span className="rounded-full bg-background/70 px-2 py-1 text-[10px] uppercase tracking-wider text-muted-foreground backdrop-blur">
                  kutish
                </span>
              )}
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground drop-shadow">{device.name}</p>
                <p className="text-[11px] text-muted-foreground">
                  {device.distance} m · 1080p · {device.online ? "jonli" : "aloqa yo'q"}
                </p>
              </div>
              <span className="translate-y-2 rounded-lg border border-primary/50 bg-background/70 p-1.5 text-primary opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Maximize2 className="size-3.5" />
              </span>
            </div>
          </div>

          {!device.online && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-[2px]">
              <span className="flex items-center gap-2 text-xs font-medium text-destructive">
                <Radio className="size-4" /> Signal yo'q
              </span>
            </div>
          )}
        </div>

        {/* Holat qatori */}
        <div className="flex items-center gap-4 border-t border-border px-3 py-2.5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span
              className={cn("size-2 rounded-full", device.online ? "bg-success" : "bg-destructive")}
            />
            {device.online ? "Onlayn" : "Oflayn"}
          </span>
          <span className="flex items-center gap-1">
            <Signal className="size-3.5" /> {device.signal}%
          </span>
          <span className={cn("ml-auto flex items-center gap-1", device.battery < 20 && "text-destructive")}>
            <BatteryMedium className="size-3.5" /> {device.battery}%
          </span>
        </div>
      </div>
    </button>
  );
}
