import { STORAGE_KEY } from "./constants";
import type { Assignment, TrayItem } from "./types";

// Read saved tray. Broken or missing data gives an empty tray instead of a crash.
export function loadTray(): TrayItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.filter(isTrayItem) : [];
  } catch {
    return [];
  }
}

// Salt check: same generic name for the same patient = possible double dose.
export function findDuplicate(items: TrayItem[], assignment: Assignment): TrayItem | undefined {
  const patient = assignment.patientName.trim().toLowerCase();
  const generic = assignment.medicine.genericName.trim().toLowerCase();
  if (!generic || generic === "unknown generic") return undefined;
  return items.find(
    (item) => item.patientName.trim().toLowerCase() === patient && item.genericName.trim().toLowerCase() === generic,
  );
}

// Short readable label ID like "DP-LZ8K2Q", printed on the pouch.
export function makeBatchId(): string {
  return `DP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

// Stored JSON is untrusted at runtime; TypeScript alone cannot validate it.
function isTrayItem(value: unknown): value is TrayItem {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  const strings = ["id", "brandName", "genericName", "manufacturer", "dosageWarning", "trayId", "batchId", "patientName"];
  return strings.every((key) => typeof row[key] === "string") &&
    ["Morning", "Afternoon", "Night"].includes(String(row["slot"])) &&
    ["pending", "dispensed"].includes(String(row["status"])) &&
    typeof row["createdAt"] === "number" &&
    (row["dispensedAt"] === null || typeof row["dispensedAt"] === "number");
}

export function dispenseItem(items: TrayItem[], trayId: string): TrayItem[] {
  return items.map((item) => item.trayId === trayId && item.status === "pending"
    ? { ...item, status: "dispensed", dispensedAt: Date.now() } : item);
}
