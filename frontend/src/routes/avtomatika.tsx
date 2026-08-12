import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Zap, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { fetchAutomations, type Automation } from "@/lib/devices";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/avtomatika")({
  head: () => ({
    meta: [
      { title: "Avtomatika — Nexus Home AI qoidalari" },
      {
        name: "description",
        content:
          "Uy AI si uchun avtomatik qoidalar: tungi qo'riqlash, notanish yuz ogohlantirishi va boshqalar.",
      },
      { property: "og:title", content: "Avtomatika — Nexus Home" },
      {
        property: "og:description",
        content: "Uy kameralari uchun avtomatik stsenariylarni yoqing va o'chiring.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AutomationPage,
});

function AutomationPage() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [loading, setLoading] = useState(true);
  const [state, setState] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchAutomations()
      .then((data) => {
        setAutomations(data);
        setState(Object.fromEntries(data.map((a) => [a.id, a.active])));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AppShell title="Avtomatika" subtitle="Yuklanmoqda...">
        <div className="flex items-center justify-center py-20">
          <div className="text-muted-foreground">Ma'lumotlar yuklanmoqda...</div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Avtomatika" subtitle="AI o'zi bajaradigan stsenariylar">
      <div className="space-y-3">
        {automations.map((a) => (
          <div
            key={a.id}
            className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-xl border border-border",
                state[a.id] ? "bg-primary/15 text-primary" : "text-muted-foreground",
              )}
            >
              <Zap className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-foreground">{a.name}</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>{a.when}</span>
                <ArrowRight className="size-3.5" />
                <span>{a.then}</span>
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={state[a.id]}
              aria-label={`${a.name} rejimini almashtirish`}
              onClick={() => setState((s) => ({ ...s, [a.id]: !s[a.id] }))}
              className={cn(
                "relative h-6 w-11 shrink-0 rounded-full border border-border transition-colors",
                state[a.id] ? "bg-primary" : "bg-secondary",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 size-4.5 rounded-full bg-background transition-all",
                  state[a.id] ? "left-[calc(100%-1.35rem)]" : "left-0.5",
                )}
              />
            </button>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
