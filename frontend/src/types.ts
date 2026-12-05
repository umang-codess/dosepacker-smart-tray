// Shapes of the data moving through the app. If the backend changes a field,
// TypeScript shows an error everywhere that field is used.

export type DoseSlot = "Morning" | "Afternoon" | "Night";

export type PouchStatus = "pending" | "dispensed";

// One medicine exactly as our backend returns it (already cleaned from OpenFDA).
export interface Medicine {
  id: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  dosageWarning: string;
}

// Response of GET /api/medicine. Either results or an error message.
export interface MedicineResponse {
  results?: Medicine[];
  error?: string;
}

// A medicine placed in a pouch for one patient. Extends Medicine, so it has all 5 fields above too.
export interface TrayItem extends Medicine {
  trayId: string;
  batchId: string;
  patientName: string;
  slot: DoseSlot;
  status: PouchStatus;
  createdAt: number;
  dispensedAt: number | null;
}

// What the pharmacist wants to add, before it becomes a TrayItem.
export interface Assignment {
  medicine: Medicine;
  patientName: string;
  slot: DoseSlot;
}

// Shown when the same generic (salt) is already in the tray for this patient.
export interface DuplicateWarning {
  assignment: Assignment;
  existing: TrayItem;
}

export interface SlotInfo {
  slot: DoseSlot;
  title: string;
  time: string;
}

export type SearchStatus = "idle" | "loading" | "error" | "done";
