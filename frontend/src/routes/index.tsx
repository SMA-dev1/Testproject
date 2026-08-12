import { useMemo, useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Radar, Wifi, Video, CircleAlert } from "lucide-react";
import { DeviceCard } from "@/components/DeviceCard";
import { CameraStatusCard } from "@/components/CameraStatusCard";

import { AppShell } from "@/components/AppShell";
import { AiAssistant } from "@/components/AiAssistant";
import { fetchDevices, fetchEvents, kindLabels, type Device, type Event } from "@/lib/devices";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexus — Yaqin atrofdagi kamera va gadjetlar paneli" },
      {
        name: "description",
        content:
          "Yon-atrofdagi kameralar va aqlli gadjetlarni bitta panelda kuzating, holatini tekshiring va AI yordamchi bilan suhbatlashing.",
      },
      { property: "og:title", content: "Nexus — Kamera va gadjetlar boshqaruv paneli" },
      {
        property: "og:description",
        content:
          "Yaqin atrofdagi qurilmalarni skaner qiling, jonli holatni ko'ring va AI yordamchidan so'rang.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "camera" | "other">("all");
  const [scanning, setScanning] = useState(false);
  const [devices, setDevices] = useState<Device[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchDevices(), fetchEvents()])
      .then(([devicesData, eventsData]) => {
        setDevices(devicesData);
        setEvents(eventsData);
        if (devicesData.length > 0 && !selectedId) {
          setSelectedId(devicesData[0].id);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const selected = devices.find((d) => d.id === selectedId) ?? undefined;

  const list = useMemo(
    () =>
      devices.filter((d) =>
        filter === "all" ? true : filter === "camera" ? d.kind === "camera" : d.kind !== "camera",
      ),
    [filter, devices],
  );

  const online = devices.filter((d) => d.online).length;
  const recording = devices.filter((d) => d.recording).length;

  if (loading) {
    return (
      <AppShell title="Boshqaruv markazi" subtitle="Yuklanmoqda...">
        <div className="flex items-center justify-center py-20">
          <div className="text-muted-foreground">Ma'lumotlar yuklanmoqda...</div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="Boshqaruv markazi"
      subtitle="Uyingizdagi kameralar va gadjetlar jonli holati"
      actions={
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
            <Wifi className="size-3.5 text-success" /> {online}/{devices.length} onlayn
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
            <Video className="size-3.5 text-destructive" /> {recording} yozuvda
          </span>
          <button
            type="button"
            onClick={() => {
              setScanning(true);
              window.setTimeout(() => setScanning(false), 2200);
            }}
            className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            <Radar className={cn("size-4", scanning && "animate-spin")} />
            {scanning ? "Skanerlanmoqda..." : "Atrofni skanerlash"}
          </button>
        </div>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-video scanlines bg-background">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative size-56 rounded-full border border-primary/25">
                  <div className="absolute inset-6 rounded-full border border-primary/20" />
                  <div className="absolute inset-16 rounded-full border border-primary/15" />
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg, oklch(0.78 0.15 190 / 0.35) 40deg, transparent 60deg)",
                      animation: "radar-sweep 4s linear infinite",
                    }}
                  />
                  {list.slice(0, 6).map((d, i) => (
                    <span
                      key={d.id}
                      className={cn(
                        "absolute size-2.5 rounded-full",
                        d.online ? "bg-success" : "bg-destructive",
                      )}
                      style={{
                        top: `${(50 + 36 * Math.sin((i * 2 * Math.PI) / 6)).toFixed(2)}%`,
                        left: `${(50 + 36 * Math.cos((i * 2 * Math.PI) / 6)).toFixed(2)}%`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute left-4 top-4 rounded-md border border-border bg-card/80 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
                {selected ? `${selected.name} · ${selected.place}` : "Jonli ko'rinish"}
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-destructive" /> LIVE 02:10:44
              </div>
            </div>
            {selected && (
              <div className="grid grid-cols-2 gap-px border-t border-border bg-border sm:grid-cols-4">
                {[
                  ["Turi", kindLabels[selected.kind]],
                  ["Signal", `${selected.signal}%`],
                  ["Batareya", `${selected.battery}%`],
                  ["Masofa", `${selected.distance} m`],
                ].map(([k, v]) => (
                  <div key={k} className="bg-card px-4 py-3">
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{k}</p>
                    <p className="mt-1 text-sm font-medium text-foreground">{v}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2">
              <h2 className="text-sm font-semibold text-foreground">Kamera holati</h2>
              <span className="text-xs text-muted-foreground">
                — kursorni olib boring, 3D preview ochiladi
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {devices
                .filter((d) => d.kind === "camera")
                .map((d) => (
                  <CameraStatusCard
                    key={d.id}
                    device={d}
                    selected={d.id === selectedId}
                    onSelect={(dev) => setSelectedId(dev.id)}
                  />
                ))}
            </div>
          </div>

          <div>

            <div className="mb-3 flex items-center gap-2">
              <h2 className="text-sm font-semibold text-foreground">Topilgan qurilmalar</h2>
              <div className="ml-auto flex gap-1 rounded-lg border border-border p-1">
                {(["all", "camera", "other"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={cn(
                      "rounded-md px-3 py-1 text-xs transition-colors",
                      filter === f
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {f === "all" ? "Hammasi" : f === "camera" ? "Kameralar" : "Gadjetlar"}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((d) => (
                <DeviceCard
                  key={d.id}
                  device={d}
                  selected={d.id === selectedId}
                  onSelect={(dev) => setSelectedId(dev.id)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <h2 className="mb-3 text-sm font-semibold text-foreground">Hodisalar tarixi</h2>
            <ul className="space-y-2">
              {events.map((e) => (
                <li key={e.time} className="flex items-center gap-3 text-sm">
                  <span className="w-12 shrink-0 text-xs text-muted-foreground">{e.time}</span>
                  <CircleAlert
                    className={cn(
                      "size-4 shrink-0",
                      e.level === "alert"
                        ? "text-destructive"
                        : e.level === "warn"
                          ? "text-accent"
                          : "text-muted-foreground",
                    )}
                  />
                  <span className="text-foreground">{e.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="lg:sticky lg:top-8 lg:h-[calc(100vh-8rem)]">
          <AiAssistant device={selected} />
        </aside>
      </div>
    </AppShell>
  );
}
