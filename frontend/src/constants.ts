import type { SlotInfo } from "./types";

export const STORAGE_KEY = "dosepacker-tray";

// Local Express server. Can be changed with VITE_API_BASE in frontend/.env.
export const DEFAULT_API_BASE: string = import.meta.env["VITE_API_BASE"] ?? "http://localhost:5000";

export const SLOTS: SlotInfo[] = [
  { slot: "Morning", title: "Morning Pouch", time: "08:00" },
  { slot: "Afternoon", title: "Afternoon Pouch", time: "14:00" },
  { slot: "Night", title: "Night Pouch", time: "21:00" },
];
