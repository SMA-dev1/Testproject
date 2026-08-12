import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Thermometer, Droplets, Camera } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TiltCard } from "@/components/Spotlight";
import { fetchDevices, fetchRooms, type Device, type Room } from "@/lib/devices";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/xonalar")({
  head: () => ({
    meta: [
      { title: "Xonalar — Nexus Home uy kuzatuvi" },
      {
        name: "description",
        content:
          "Uydagi har bir xona bo'yicha harorat, namlik va ulangan kameralar holatini bitta ro'yxatda ko'ring.",
      },
      { property: "og:title", content: "Xonalar — Nexus Home" },
      {
        property: "og:description",
        content: "Har bir xonaning harorati, namligi va qurilmalari bir joyda.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RoomsPage,
});

const statusStyle = {
  xavfsiz: "text-success border-success/40 bg-success/10",
  kuzatuvda: "text-primary border-primary/40 bg-primary/10",
  diqqat: "text-destructive border-destructive/40 bg-destructive/10",
};

function RoomsPage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchDevices(), fetchRooms()])
      .then(([devicesData, roomsData]) => {
        setDevices(devicesData);
        setRooms(roomsData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AppShell title="Xonalar" subtitle="Yuklanmoqda...">
        <div className="flex items-center justify-center py-20">
          <div className="text-muted-foreground">Ma'lumotlar yuklanmoqda...</div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Xonalar" subtitle="Uydagi har bir zona va unga ulangan qurilmalar">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room, i) => (
          <TiltCard key={room.id} className="animate-fade-in" >
            <div
              className="group h-full rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start gap-3">
                <h2 className="text-base font-semibold text-foreground">{room.name}</h2>
                <span
                  className={cn(
                    "ml-auto rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                    statusStyle[room.status],
                  )}
                >
                  {room.status}
                </span>
              </div>

              <div className="mt-4 flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Thermometer className="size-4 text-accent" /> {room.temp}°C
                </span>
                <span className="flex items-center gap-1.5">
                  <Droplets className="size-4 text-primary" /> {room.humidity}%
                </span>
              </div>

              <ul className="mt-4 space-y-2 border-t border-border pt-4">
                {room.deviceIds.map((id) => {
                  const d = devices.find((x) => x.id === id);
                  if (!d) return null;
                  return (
                    <li key={id} className="flex items-center gap-2 text-sm">
                      <Camera className="size-3.5 text-muted-foreground" />
                      <span className="truncate text-foreground">{d.name}</span>
                      <span
                        className={cn(
                          "ml-auto size-2 rounded-full",
                          d.online ? "bg-success" : "bg-destructive",
                        )}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          </TiltCard>
        ))}
      </div>
    </AppShell>
  );
}
