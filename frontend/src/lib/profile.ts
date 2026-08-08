import { useCallback, useEffect, useState } from "react";

export type HomeProfile = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  apartment: string;
  homeType: "kvartira" | "hovli" | "ofis";
  rooms: number;
  residents: number;
  pin: string;
  emergencyContact: string;
  notes: string;
};

const KEY = "nexus-home-profile";

export const emptyProfile: HomeProfile = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  apartment: "",
  homeType: "kvartira",
  rooms: 3,
  residents: 3,
  pin: "",
  emergencyContact: "",
  notes: "",
};

/** Ro'yxatdan o'tgan uy egasi ma'lumotlari (faqat brauzerda saqlanadi). */
export function useHomeProfile() {
  const [profile, setProfile] = useState<HomeProfile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setProfile(JSON.parse(raw) as HomeProfile);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const save = useCallback((p: HomeProfile) => {
    setProfile(p);
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      /* ignore */
    }
  }, []);

  const reset = useCallback(() => {
    setProfile(null);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return { profile, ready, save, reset };
}
