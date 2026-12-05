import Button from "./components/Button";
import { useEffect, useState } from "react";
import AssignForm from "./components/AssignForm";
import DuplicateAlert from "./components/DuplicateAlert";
import MedicineSearch from "./components/MedicineSearch";
import SummaryBar from "./components/SummaryBar";
import TrayBoard from "./components/TrayBoard";
import { DEFAULT_API_BASE, STORAGE_KEY } from "./constants";
import { dispenseItem, findDuplicate, loadTray, makeBatchId } from "./tray";
import type { Assignment, DoseSlot, DuplicateWarning, Medicine, TrayItem } from "./types";

interface AppProps {
  apiBase?: string;
}

export default function App({ apiBase = DEFAULT_API_BASE }: AppProps) {
  // Function form: localStorage is read once on first render, not on every render.
  const [items, setItems] = useState<TrayItem[]>(loadTray);
  const [selected, setSelected] = useState<Medicine | null>(null);
  const [warning, setWarning] = useState<DuplicateWarning | null>(null);
  const [storageError, setStorageError] = useState("");
  const [patientFilter, setPatientFilter] = useState("All");

  // Save every time the tray changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      setStorageError("");
    } catch { setStorageError("Tray could not be saved. Browser storage may be full or disabled."); }
  }, [items]);

  function addToTray({ medicine, patientName, slot }: Assignment) {
    const newItem: TrayItem = {
      ...medicine,
      trayId: crypto.randomUUID(),
      batchId: makeBatchId(),
      patientName,
      slot,
      status: "pending",
      createdAt: Date.now(),
      dispensedAt: null,
    };
    setItems((current) => [newItem, ...current]);
    setSelected(null);
    setWarning(null);
  }

  function handleAssign(patientName: string, slot: DoseSlot) {
    if (!selected) return;
    const assignment: Assignment = { medicine: selected, patientName, slot };
    const existing = findDuplicate(items, assignment);
    // Stop and ask first if this salt is already in this patient's tray.
    if (existing) {
      setWarning({ assignment, existing });
      return;
    }
    addToTray(assignment);
  }

  function dispense(trayId: string) {
    setItems((current) => dispenseItem(current, trayId));
  }

  function remove(trayId: string) {
    setItems((current) => current.filter((item) => item.trayId !== trayId));
  }

  function clearDispensed() {
    setItems((current) => current.filter((item) => item.status !== "dispensed"));
  }

  // Derived values: calculated from items on each render, so they never go out of sync.
  const patients = [...new Set(items.map((item) => item.patientName))].sort();
  const visibleItems = (patientFilter === "All" || !patients.includes(patientFilter)) ? items : items.filter((item) => item.patientName === patientFilter);
  const dispensedCount = items.filter((item) => item.status === "dispensed").length;

  return (
    <div className="min-h-screen bg-dp-bg font-sans text-dp-ink">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-dp-line bg-dp-card px-5 py-3">
        <div>
          <h1 className="text-xl font-semibold">DosePacker Smart Tray</h1>
          <p className="text-xs text-dp-muted">Medication verification and dispensing</p>
        </div>
        <span className="font-mono text-xs text-dp-muted">STATION 01</span>
      </header>

      <p className="border-b border-dp-line px-5 py-2 text-xs text-dp-muted">Educational simulation · no hardware connection · not for clinical use. Use fictional patient names.</p>
      {storageError && <p role="alert" className="px-5 py-2 text-sm text-dp-danger">{storageError}</p>}
      <SummaryBar
        total={items.length}
        pending={items.length - dispensedCount}
        dispensed={dispensedCount}
        patients={patients.length}
      />

      <main className="grid gap-5 p-5 pb-20 lg:grid-cols-[20rem_1fr]">
        <aside className="space-y-4">
          <MedicineSearch apiBase={apiBase} selectedId={selected?.id ?? null} onSelect={(medicine) => { setSelected(medicine); setWarning(null); }} />
          <AssignForm medicine={selected} onAssign={handleAssign} />
          {warning && (
            <DuplicateAlert
              warning={warning}
              onCancel={() => setWarning(null)}
            />
          )}
        </aside>

        <section aria-label="Tray">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">Virtual tray</h2>
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <label htmlFor="patient-filter" className="text-xs text-dp-muted">Patient</label>
              <select
                id="patient-filter"
                value={patientFilter}
                onChange={(e) => setPatientFilter(e.target.value)}
                className="max-w-40 rounded-md border border-dp-line bg-dp-card px-2 py-1 text-sm"
              >
                <option value="All">All</option>
                {patients.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <Button
                type="button"
                onClick={clearDispensed}
                disabled={dispensedCount === 0}
                className="text-xs text-dp-muted hover:text-dp-ink disabled:opacity-40"
              >
                Clear dispensed
              </Button>
            </div>
          </div>
          <TrayBoard items={visibleItems} onDispense={dispense} onRemove={remove} />
        </section>
      </main>
    </div>
  );
}
