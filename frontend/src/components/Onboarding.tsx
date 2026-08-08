import { useState } from "react";
import {
  ShieldCheck,
  User,
  MapPin,
  Home,
  Check,
  ArrowRight,
  ArrowLeft,
  KeyRound,
} from "lucide-react";
import { emptyProfile, type HomeProfile } from "@/lib/profile";
import { cn } from "@/lib/utils";

const steps = [
  { id: 0, label: "Shaxsiy ma'lumot", icon: User },
  { id: 1, label: "Uy manzili", icon: MapPin },
  { id: 2, label: "Uy haqida", icon: Home },
  { id: 3, label: "Xavfsizlik", icon: KeyRound },
] as const;

const field =
  "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/70 focus:ring-2 focus:ring-primary/20";
const label = "mb-1.5 block text-xs font-medium text-muted-foreground";

/** Saytga birinchi kirganda ochiladigan ro'yxatdan o'tish oynasi. */
export function Onboarding({ onDone }: { onDone: (p: HomeProfile) => void }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<HomeProfile>(emptyProfile);

  const set = <K extends keyof HomeProfile>(k: K, v: HomeProfile[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const valid =
    step === 0
      ? form.fullName.trim().length > 1 && form.phone.trim().length > 5
      : step === 1
        ? form.city.trim().length > 1 && form.address.trim().length > 2
        : step === 2
          ? form.rooms > 0 && form.residents > 0
          : form.pin.trim().length >= 4;

  const next = () => {
    if (!valid) return;
    if (step === steps.length - 1) onDone(form);
    else setStep((s) => s + 1);
  };

  return (
    <div className="relative min-h-screen overflow-hidden panel-glow">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.78 0.15 190 / 0.14) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.15 190 / 0.14) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-10 sm:px-6">
        <div className="mb-8 animate-fade-in text-center">
          <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <ShieldCheck className="size-7" />
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Nexus Home tizimiga xush kelibsiz
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Boshqaruv panelini ochishdan oldin uy egasi va uy manzili ma'lumotlarini
            kiriting — AI yordamchi shu ma'lumotlar asosida ishlaydi.
          </p>
        </div>

        {/* Qadamlar */}
        <ol className="mb-6 flex items-center gap-2">
          {steps.map((s, i) => (
            <li key={s.id} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border text-xs transition-colors",
                  i < step
                    ? "border-success/60 bg-success/15 text-success"
                    : i === step
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border text-muted-foreground",
                )}
              >
                {i < step ? <Check className="size-4" /> : <s.icon className="size-4" />}
              </span>
              {i < steps.length - 1 && (
                <span
                  className={cn(
                    "h-px flex-1 transition-colors",
                    i < step ? "bg-success/60" : "bg-border",
                  )}
                />
              )}
            </li>
          ))}
        </ol>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_30px_80px_-40px_oklch(0.78_0.15_190/0.5)] sm:p-6">
          <p className="mb-4 text-sm font-semibold text-foreground">
            {step + 1}. {steps[step]!.label}
          </p>

          <div key={step} className="grid animate-fade-in gap-4 sm:grid-cols-2">
            {step === 0 && (
              <>
                <div className="sm:col-span-2">
                  <label className={label} htmlFor="fullName">To'liq ism-familiya *</label>
                  <input id="fullName" className={field} value={form.fullName}
                    onChange={(e) => set("fullName", e.target.value)} placeholder="Aziz Karimov" />
                </div>
                <div>
                  <label className={label} htmlFor="phone">Telefon raqam *</label>
                  <input id="phone" className={field} value={form.phone}
                    onChange={(e) => set("phone", e.target.value)} placeholder="+998 90 123 45 67" />
                </div>
                <div>
                  <label className={label} htmlFor="email">Email</label>
                  <input id="email" type="email" className={field} value={form.email}
                    onChange={(e) => set("email", e.target.value)} placeholder="aziz@mail.uz" />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div>
                  <label className={label} htmlFor="city">Shahar / tuman *</label>
                  <input id="city" className={field} value={form.city}
                    onChange={(e) => set("city", e.target.value)} placeholder="Toshkent, Yunusobod" />
                </div>
                <div>
                  <label className={label} htmlFor="apartment">Kvartira / uy raqami</label>
                  <input id="apartment" className={field} value={form.apartment}
                    onChange={(e) => set("apartment", e.target.value)} placeholder="12-uy, 34-xonadon" />
                </div>
                <div className="sm:col-span-2">
                  <label className={label} htmlFor="address">Ko'cha va manzil *</label>
                  <input id="address" className={field} value={form.address}
                    onChange={(e) => set("address", e.target.value)} placeholder="Amir Temur ko'chasi 45" />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="sm:col-span-2">
                  <span className={label}>Uy turi</span>
                  <div className="flex gap-2">
                    {(["kvartira", "hovli", "ofis"] as const).map((t) => (
                      <button key={t} type="button" onClick={() => set("homeType", t)}
                        className={cn(
                          "flex-1 rounded-lg border px-3 py-2 text-xs capitalize transition-colors",
                          form.homeType === t
                            ? "border-primary bg-primary/15 text-primary"
                            : "border-border text-muted-foreground hover:text-foreground",
                        )}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={label} htmlFor="rooms">Xonalar soni *</label>
                  <input id="rooms" type="number" min={1} max={30} className={field} value={form.rooms}
                    onChange={(e) => set("rooms", Number(e.target.value))} />
                </div>
                <div>
                  <label className={label} htmlFor="residents">Yashovchilar soni *</label>
                  <input id="residents" type="number" min={1} max={30} className={field} value={form.residents}
                    onChange={(e) => set("residents", Number(e.target.value))} />
                </div>
                <div className="sm:col-span-2">
                  <label className={label} htmlFor="notes">AI uchun qo'shimcha izoh</label>
                  <textarea id="notes" rows={3} className={field} value={form.notes}
                    onChange={(e) => set("notes", e.target.value)}
                    placeholder="Masalan: uyda it bor, kechasi hovlida harakat bo'lishi normal" />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <label className={label} htmlFor="pin">Xavfsizlik PIN kodi (4+ raqam) *</label>
                  <input id="pin" inputMode="numeric" className={field} value={form.pin}
                    onChange={(e) => set("pin", e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="••••" />
                </div>
                <div>
                  <label className={label} htmlFor="emergency">Favqulodda aloqa raqami</label>
                  <input id="emergency" className={field} value={form.emergencyContact}
                    onChange={(e) => set("emergencyContact", e.target.value)} placeholder="+998 71 100 00 00" />
                </div>
                <p className="text-xs text-muted-foreground sm:col-span-2">
                  Ma'lumotlar faqat shu brauzerda saqlanadi (demo rejim).
                </p>
              </>
            )}
          </div>

          <div className="mt-6 flex items-center gap-3">
            {step > 0 && (
              <button type="button" onClick={() => setStep((s) => s - 1)}
                className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
                <ArrowLeft className="size-4" /> Orqaga
              </button>
            )}
            <button type="button" onClick={next} disabled={!valid}
              className="ml-auto flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
              {step === steps.length - 1 ? "Tizimga kirish" : "Davom etish"}
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
