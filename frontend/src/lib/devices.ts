import { api } from "./api";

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

// API functions to fetch data from backend
export const fetchDevices = async (): Promise<Device[]> => {
  return api.get("/api/devices/");
};

export const fetchEvents = async () => {
  return api.get("/api/events/");
};

export type Event = {
  time: string;
  text: string;
  level: "alert" | "warn" | "info";
};

export type Room = {
  id: string;
  name: string;
  temp: number;
  humidity: number;
  deviceIds: string[];
  status: "xavfsiz" | "kuzatuvda" | "diqqat";
};

export const fetchRooms = async (): Promise<Room[]> => {
  return api.get("/api/rooms/");
};

export type Recording = {
  id: string;
  device: string;
  title: string;
  time: string;
  duration: string;
  size: string;
  tag: "harakat" | "ovoz" | "jadval";
};

export const fetchRecordings = async (): Promise<Recording[]> => {
  return api.get("/api/recordings/");
};

export type Automation = {
  id: string;
  name: string;
  when: string;
  then: string;
  active: boolean;
};

export const fetchAutomations = async (): Promise<Automation[]> => {
  return api.get("/api/automations/");
};
