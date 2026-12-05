import Button from "./Button";
import { formatTime } from "../tray";
import type { TrayItem } from "../types";

interface PouchCardProps {
  item: TrayItem;
  time: string;
  onDispense: (trayId: string) => void;
  onRemove: (trayId: string) => void;
}

// Looks like a printed pharmacy label: who, what, when, batch.
export default function PouchCard({ item, time, onDispense, onRemove }: PouchCardProps) {
  const dispensed = item.status === "dispensed";
  return (
    <article
      aria-label={`${item.brandName} for ${item.patientName}`}
      className={`break-words rounded-md border bg-dp-card ${dispensed ? "border-dp-line opacity-70" : "border-dp-line"}`}
    >
      <header className="flex items-center justify-between border-b border-dashed border-dp-line px-3 py-2">
        <span className="font-mono text-xs text-dp-muted">{item.batchId}</span>
        <span className="font-mono text-xs text-dp-ink">{time}</span>
      </header>
      <div className="space-y-1 px-3 py-2">
        <p className="text-xs text-dp-muted">Patient</p>
        <p className="text-sm font-semibold text-dp-ink">{item.patientName}</p>
        <p className="pt-1 text-sm font-medium text-dp-ink">{item.brandName}</p>
        <p className="font-mono text-xs uppercase text-dp-muted">{item.genericName}</p>
        <p className="text-xs text-dp-muted">{item.manufacturer}</p>
        <details className="border-l-2 border-dp-warn pl-2 text-xs text-dp-ink"><summary className="cursor-pointer text-dp-warn">FDA label warning</summary><p className="mt-2 max-h-48 overflow-y-auto">{item.dosageWarning}</p></details>
      </div>
      <footer className="flex items-center justify-between gap-2 border-t border-dp-line px-3 py-2">
        {dispensed && item.dispensedAt !== null ? (
          <span className="font-mono text-xs text-dp-accent">DISPENSED {formatTime(item.dispensedAt)}</span>
        ) : (
          <Button
            type="button"
            onClick={() => onDispense(item.trayId)}
            className="rounded-md bg-dp-accent px-3 py-1.5 text-xs font-medium text-dp-card hover:bg-dp-accent-dark"
          >
            Dispense Pouch
          </Button>
        )}
        <Button type="button" onClick={() => onRemove(item.trayId)} className="text-xs text-dp-muted hover:text-dp-danger">
          Remove
        </Button>
      </footer>
    </article>
  );
}
