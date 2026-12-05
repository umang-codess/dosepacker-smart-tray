import { SLOTS } from "../constants";
import type { TrayItem } from "../types";
import PouchCard from "./PouchCard";

interface TrayBoardProps {
  items: TrayItem[];
  onDispense: (trayId: string) => void;
  onRemove: (trayId: string) => void;
}

export default function TrayBoard({ items, onDispense, onRemove }: TrayBoardProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {SLOTS.map((info) => {
        // Each column only shows its own slot. Derived from items, not stored separately.
        const slotItems = items.filter((item) => item.slot === info.slot);
        return (
          <section key={info.slot} aria-label={info.title} className="rounded-md border border-dp-line bg-dp-bg">
            <header className="flex items-center justify-between border-b border-dp-line px-3 py-2">
              <h3 className="text-sm font-semibold text-dp-ink">{info.title}</h3>
              <span className="font-mono text-xs text-dp-muted">{info.time} · {slotItems.length}</span>
            </header>
            <div className="space-y-3 p-3">
              {slotItems.length === 0 ? (
                <p className="py-6 text-center text-xs text-dp-muted">Empty pouch</p>
              ) : (
                slotItems.map((item) => (
                  <PouchCard key={item.trayId} item={item} time={info.time} onDispense={onDispense} onRemove={onRemove} />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
