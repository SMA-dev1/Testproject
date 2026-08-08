import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Moon, Wifi, ShieldAlert, Cpu, UserRound, LogOut } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { cn } from "@/lib/utils";
import { useHomeProfile } from "@/lib/profile";

export const Route = createFileRoute("/sozlamalar")({
  head: () => ({
    meta: [
      { title: "Sozlamalar — Nexus Home paneli" },
      {
        name: "description",
        content:
          "Bildirishnomalar, tungi rejim, AI sezgirligi va tarmoq sozlamalarini uy egasi o'zi boshqaradi.",
      },
      { property: "og:title", content: "Sozlamalar — Nexus Home" },
      {
        property: "og:description",
        content: "Uy AI paneli uchun bildirishnoma, tungi rejim va AI sezgirligi sozlamalari.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

const toggles = [
  { id: "notify", icon: Bell, title: "Bildirishnomalar", desc: "Har bir hodisada telefonga xabar" },
  { id: "night", icon: Moon, title: "Tungi rejim", desc: "23:00 – 06:00 orasida yuqori sezgirlik" },
  { id: "alert", icon: ShieldAlert, title: "Sirena", desc: "Notanish shaxsda ovozli ogohlantirish" },
  { id: "wifi", icon: Wifi, title: "Zaxira internet", desc: "Aloqa uzilsa mobil tarmoqqa o'tish" },
];

function SettingsPage() {
  const [on, setOn] = useState<Record<string, boolean>>({
    notify: true,
    night: true,
    alert: false,
    wifi: true,
  });
  const [sensitivity, setSensitivity] = useState(65);

  return (
    <AppShell title="Sozlamalar" subtitle="Uy egasi uchun boshqaruv parametrlari">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          {toggles.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <span className="flex size-10 items-center justify-center rounded-xl border border-border text-primary">
                <t.icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">{t.title}</p>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on[t.id]}
                aria-label={t.title}
                onClick={() => setOn((s) => ({ ...s, [t.id]: !s[t.id] }))}
                className={cn(
                  "relative h-6 w-11 shrink-0 rounded-full border border-border transition-colors",
                  on[t.id] ? "bg-primary" : "bg-secondary",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-4.5 rounded-full bg-background transition-all",
                    on[t.id] ? "left-[calc(100%-1.35rem)]" : "left-0.5",
                  )}
                />
              </button>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Cpu className="size-5" />
            </span>
            <div>
              <p className="font-medium text-foreground">AI sezgirligi</p>
              <p className="text-xs text-muted-foreground">
                Qanchalik yuqori bo'lsa, shunchalik ko'p hodisa qayd etiladi
              </p>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={sensitivity}
            aria-label="AI sezgirligi"
            onChange={(e) => setSensitivity(Number(e.target.value))}
            className="mt-6 w-full accent-[var(--primary)]"
          />
          <p className="mt-2 text-sm text-foreground">{sensitivity}%</p>

          <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
            {[
              ["Saqlash muddati", "30 kun"],
              ["Bulut hajmi", "128 GB dan 41 GB band"],
              ["Model", "Nexus Vision v3 (lokal)"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <span className="text-muted-foreground">{k}</span>
                <span className="text-foreground">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <ProfileCard />
      </div>

    </AppShell>
  );
}

function ProfileCard() {
  const { profile, reset } = useHomeProfile();
  if (!profile) return null;

  const rows: [string, string][] = [
    ["Uy egasi", profile.fullName],
    ["Telefon", profile.phone],
    ["Email", profile.email || "—"],
    ["Manzil", `${profile.city}, ${profile.address}${profile.apartment ? `, ${profile.apartment}` : ""}`],
    ["Uy turi", profile.homeType],
    ["Xonalar / yashovchilar", `${profile.rooms} / ${profile.residents}`],
    ["Favqulodda aloqa", profile.emergencyContact || "—"],
  ];

  return (
    <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
        <UserRound className="size-4 text-primary" /> Ro'yxatdan o'tgan ma'lumotlar
      </h2>
      <div className="space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <span className="text-muted-foreground">{k}</span>
            <span className="text-right text-foreground">{v}</span>
          </div>
        ))}
      </div>
      {profile.notes && (
        <p className="mt-4 rounded-lg border border-border bg-background p-3 text-xs text-muted-foreground">
          AI izohi: {profile.notes}
        </p>
      )}
      <button
        type="button"
        onClick={reset}
        className="mt-5 flex items-center gap-2 rounded-lg border border-destructive/50 px-4 py-2 text-xs text-destructive transition-colors hover:bg-destructive/10"
      >
        <LogOut className="size-3.5" /> Ma'lumotlarni o'chirish va qayta ro'yxatdan o'tish
      </button>
    </div>
  );
}
