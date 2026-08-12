import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Play, Clock, HardDrive } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { fetchRecordings, type Recording } from "@/lib/devices";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/yozuvlar")({
  head: () => ({
    meta: [
      { title: "Yozuvlar — Nexus Home kamera arxivi" },
      {
        name: "description",
        content:
          "Uy kameralarining harakat, ovoz va jadval bo'yicha saqlangan yozuvlarini filtrlab ko'ring.",
      },
      { property: "og:title", content: "Yozuvlar — Nexus Home" },
      {
        property: "og:description",
        content: "Harakat, ovoz va jadval yozuvlari arxivi bitta ro'yxatda.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RecordingsPage,
});

const tags = ["hammasi", "harakat", "ovoz", "jadval"] as const;

function RecordingsPage() {
  const [tag, setTag] = useState<(typeof tags)[number]>("hammasi");
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecordings()
      .then(setRecordings)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const list = recordings.filter((r) => tag === "hammasi" || r.tag === tag);

  if (loading) {
    return (
      <AppShell title="Yozuvlar" subtitle="Yuklanmoqda...">
        <div className="flex items-center justify-center py-20">
          <div className="text-muted-foreground">Ma'lumotlar yuklanmoqda...</div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="Yozuvlar"
      subtitle="Saqlangan video va audio arxiv"
      actions={
        <div className="flex gap-1 rounded-lg border border-border p-1">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={cn(
                "rounded-md px-3 py-1 text-xs capitalize transition-colors",
                tag === t
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((r) => (
          <article
            key={r.id}
            className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50"
          >
            <div className="relative aspect-video scanlines bg-background">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-12 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary transition-transform group-hover:scale-110">
                  <Play className="size-5" />
                </span>
              </div>
              <span className="absolute right-2 top-2 rounded-md bg-background/80 px-2 py-0.5 text-[11px] text-muted-foreground backdrop-blur">
                {r.tag}
              </span>
            </div>
            <div className="p-4">
              <p className="font-medium text-foreground">{r.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {r.device} · {r.time}
              </p>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" /> {r.duration}
                </span>
                <span className="flex items-center gap-1">
                  <HardDrive className="size-3.5" /> {r.size}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
