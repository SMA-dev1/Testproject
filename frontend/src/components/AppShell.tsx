import { Link } from "@tanstack/react-router";
import { House, LayoutGrid, Film, Workflow, Settings, ShieldCheck, UserRound } from "lucide-react";
import { Spotlight } from "@/components/Spotlight";
import { Onboarding } from "@/components/Onboarding";
import { useHomeProfile } from "@/lib/profile";
import { devices } from "@/lib/devices";


const nav = [
  { to: "/", label: "Boshqaruv", icon: House },
  { to: "/xonalar", label: "Xonalar", icon: LayoutGrid },
  { to: "/yozuvlar", label: "Yozuvlar", icon: Film },
  { to: "/avtomatika", label: "Avtomatika", icon: Workflow },
  { to: "/sozlamalar", label: "Sozlamalar", icon: Settings },
] as const;

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const online = devices.filter((d) => d.online).length;
  const { profile, ready, save } = useHomeProfile();

  if (!ready) {
    return <div className="min-h-screen bg-background" />;
  }

  if (!profile) {
    return <Onboarding onDone={save} />;
  }

  return (
    <div className="relative min-h-screen panel-glow">
      <Spotlight />

      <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <ShieldCheck className="size-5" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              Nexus Home
            </span>
          </Link>
          <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground sm:flex">
            <span className="size-2 rounded-full bg-success" style={{ animation: "pulse-ring 2s infinite" }} />
            {online}/{devices.length} onlayn
          </span>
          <Link
            to="/sozlamalar"
            className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <UserRound className="size-3.5 text-primary" />
            <span className="max-w-28 truncate">{profile.fullName}</span>
          </Link>
        </div>


        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6 [scrollbar-width:none]">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="group relative flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary"
            >
              <n.icon className="size-4 transition-transform group-hover:-translate-y-0.5" />
              {n.label}
              <span className="absolute inset-x-2 -bottom-0.5 h-px scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
            </Link>
          ))}
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end gap-4">
          <div className="animate-fade-in">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {actions && <div className="ml-auto">{actions}</div>}
        </div>
        {children}
      </main>

      <footer className="relative z-10 border-t border-border px-6 py-6 text-center text-xs text-muted-foreground">
        Nexus Home · uy xavfsizligi uchun AI boshqaruv paneli (demo)
      </footer>
    </div>
  );
}
