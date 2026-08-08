import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Device } from "@/lib/devices";

type Msg = { id: string; role: "user" | "ai"; text: string };

const suggestions = [
  "Qaysi qurilmalar oflayn?",
  "Batareyasi kam qurilmalarni ko'rsat",
  "Oxirgi harakat qayerda aniqlandi?",
  "Barcha kameralarni yozuvga o'tkaz",
];

function mockReply(question: string, device?: Device): string {
  const q = question.toLowerCase();
  if (q.includes("oflayn") || q.includes("offline"))
    return "Hozirda 2 ta qurilma oflayn: **Zina kamerasi** (Podezd) va **Patrul dron** (Tom). Zina kamerasi 01:12 da aloqani yo'qotgan — Wi-Fi signalini tekshirishni tavsiya qilaman.";
  if (q.includes("batare") || q.includes("zaryad"))
    return "Batareyasi past qurilmalar: **Zina kamerasi — 12%**, **Patrul dron — 27%**, **Orqa hovli — 31%**. Birinchi ikkitasini bugun quvvatlantiring.";
  if (q.includes("harakat") || q.includes("hodisa"))
    return "Oxirgi harakat **02:04** da *Kirish eshigi* kamerasida aniqlandi. Tasvirda bitta odam siluети 6 soniya turgan, keyin chapga yurgan. Xavf darajasi: past.";
  if (q.includes("yozuv") || q.includes("rec"))
    return "Tayyor — 3 ta onlayn kamera yozuv rejimiga o'tkazildi (demo rejimi). Oflayn qurilmalar aloqa tiklangach avtomatik qo'shiladi.";
  if (device)
    return `**${device.name}** hozir ${device.online ? "onlayn" : "oflayn"}. Signal ${device.signal}%, batareya ${device.battery}%, masofa ${device.distance} m. Savolingizni shu qurilma bo'yicha aniqroq bering.`;
  return "Men yon-atrofdagi kameralar va gadjetlar bo'yicha yordam beraman: holat, batareya, signal, hodisalar va yozuvlar. Nimani tekshiray?";
}

export function AiAssistant({ device }: { device?: Device | undefined }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "hello",
      role: "ai",
      text: "Salom! Men **Nexus AI** — qurilmalaringiz bo'yicha yordamchingizman. Nimani tekshiramiz?",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const send = (text: string) => {
    const value = text.trim();
    if (!value || typing) return;
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text: value }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "ai", text: mockReply(value, device) },
      ]);
      setTyping(false);
      inputRef.current?.focus();
    }, 900);
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card">
      <div className="flex items-center gap-3 border-b border-border p-4">
        <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Sparkles className="size-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-foreground">Nexus AI yordamchi</p>
          <p className="text-xs text-muted-foreground">
            {device ? `Fokus: ${device.name}` : "Barcha qurilmalar"}
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-md border border-border",
                m.role === "ai" ? "text-primary" : "text-accent",
              )}
            >
              {m.role === "ai" ? <Bot className="size-4" /> : <User className="size-4" />}
            </span>
            <p
              className={cn(
                "max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed",
                m.role === "ai"
                  ? "bg-secondary text-foreground"
                  : "bg-primary text-primary-foreground",
              )}
              dangerouslySetInnerHTML={{
                __html: m.text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
              }}
            />
          </div>
        ))}
        {typing && (
          <div className="flex items-center gap-2 pl-10 text-xs text-muted-foreground">
            <span className="size-1.5 animate-bounce rounded-full bg-primary" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:120ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:240ms]" />
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-border p-3">
        <div className="mb-2 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Savolingizni yozing..."
            className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
          />
          <button
            type="submit"
            disabled={typing || !input.trim()}
            className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
