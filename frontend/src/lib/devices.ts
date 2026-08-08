export type DeviceKind = "camera" | "sensor" | "speaker" | "lock" | "drone";

export type Device = {
  id: string;
  name: string;
  place: string;
  kind: DeviceKind;
  signal: number; // 0-100
  battery: number; // 0-100
  distance: number; // metres
  online: boolean;
  recording?: boolean;
};

export const kindLabels: Record<DeviceKind, string> = {
  camera: "Kamera",
  sensor: "Sensor",
  speaker: "Karnay",
  lock: "Qulf",
  drone: "Dron",
};

export const devices: Device[] = [
  { id: "cam-01", name: "Kirish eshigi", place: "Hovli", kind: "camera", signal: 92, battery: 78, distance: 6, online: true, recording: true },
  { id: "cam-02", name: "Garaj kamerasi", place: "Garaj", kind: "camera", signal: 74, battery: 54, distance: 14, online: true, recording: true },
  { id: "cam-03", name: "Orqa hovli", place: "Bog'", kind: "camera", signal: 61, battery: 31, distance: 22, online: true, recording: false },
  { id: "cam-04", name: "Zina kamerasi", place: "Podezd", kind: "camera", signal: 38, battery: 12, distance: 35, online: false, recording: false },
  { id: "snr-01", name: "Harakat sensori", place: "Dahliz", kind: "sensor", signal: 88, battery: 64, distance: 4, online: true },
  { id: "lck-01", name: "Aqlli qulf", place: "Kirish", kind: "lock", signal: 81, battery: 90, distance: 5, online: true },
  { id: "spk-01", name: "Ogohlantirish karnay", place: "Hovli", kind: "speaker", signal: 70, battery: 45, distance: 9, online: true },
  { id: "drn-01", name: "Patrul dron", place: "Tom", kind: "drone", signal: 55, battery: 27, distance: 41, online: false },
];

export const events = [
  { time: "02:04", text: "Kirish eshigi: harakat aniqlandi", level: "warn" as const },
  { time: "01:47", text: "Garaj kamerasi: yozuv saqlandi", level: "info" as const },
  { time: "01:12", text: "Zina kamerasi aloqani yo'qotdi", level: "alert" as const },
  { time: "00:38", text: "Aqlli qulf yopildi", level: "info" as const },
];

export type Room = {
  id: string;
  name: string;
  temp: number;
  humidity: number;
  deviceIds: string[];
  status: "xavfsiz" | "kuzatuvda" | "diqqat";
};

export const rooms: Room[] = [
  { id: "r1", name: "Kirish / Dahliz", temp: 22, humidity: 41, deviceIds: ["cam-01", "snr-01", "lck-01"], status: "kuzatuvda" },
  { id: "r2", name: "Mehmonxona", temp: 24, humidity: 38, deviceIds: ["spk-01"], status: "xavfsiz" },
  { id: "r3", name: "Garaj", temp: 18, humidity: 52, deviceIds: ["cam-02"], status: "xavfsiz" },
  { id: "r4", name: "Hovli va bog'", temp: 16, humidity: 63, deviceIds: ["cam-03", "drn-01"], status: "diqqat" },
  { id: "r5", name: "Podezd", temp: 19, humidity: 47, deviceIds: ["cam-04"], status: "diqqat" },
];

export type Recording = {
  id: string;
  device: string;
  title: string;
  time: string;
  duration: string;
  size: string;
  tag: "harakat" | "ovoz" | "jadval";
};

export const recordings: Recording[] = [
  { id: "v1", device: "Kirish eshigi", title: "Eshik oldida odam", time: "Bugun 02:04", duration: "00:42", size: "84 MB", tag: "harakat" },
  { id: "v2", device: "Garaj kamerasi", title: "Avtomobil kirdi", time: "Bugun 01:47", duration: "01:18", size: "142 MB", tag: "harakat" },
  { id: "v3", device: "Orqa hovli", title: "Kechki jadval yozuvi", time: "Bugun 00:00", duration: "10:00", size: "1.1 GB", tag: "jadval" },
  { id: "v4", device: "Ogohlantirish karnay", title: "Baland ovoz aniqlandi", time: "Kecha 23:12", duration: "00:20", size: "12 MB", tag: "ovoz" },
  { id: "v5", device: "Aqlli qulf", title: "Qulf kodi kiritildi", time: "Kecha 21:36", duration: "00:08", size: "6 MB", tag: "harakat" },
];

export type Automation = {
  id: string;
  name: string;
  when: string;
  then: string;
  active: boolean;
};

export const automations: Automation[] = [
  { id: "a1", name: "Tungi qo'riqlash", when: "Har kuni 23:00 da", then: "Barcha kameralar yozuvga o'tadi", active: true },
  { id: "a2", name: "Mehmon rejimi", when: "Aqlli qulf ochilganda", then: "Dahliz chiroqlari yoqiladi", active: true },
  { id: "a3", name: "Notanish yuz", when: "AI notanish yuzni ko'rsa", then: "Telefonga bildirishnoma + 30s yozuv", active: true },
  { id: "a4", name: "Batareya ogohligi", when: "Zaryad 20% dan pastga tushsa", then: "Egasiga eslatma yuboriladi", active: false },
  { id: "a5", name: "Hech kim yo'q", when: "Uyda hech kim bo'lmaganda", then: "Dron 30 daqiqada bir patrul qiladi", active: false },
];
