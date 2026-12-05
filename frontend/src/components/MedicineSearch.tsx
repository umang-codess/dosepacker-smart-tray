import Button from "./Button";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { searchMedicines } from "../api";
import type { Medicine, SearchStatus } from "../types";

interface MedicineSearchProps {
  apiBase: string;
  selectedId: string | null;
  onSelect: (medicine: Medicine) => void;
}

export default function MedicineSearch({ apiBase, selectedId, onSelect }: MedicineSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Medicine[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [error, setError] = useState("");
  // Keeps the last request so a new search can cancel an old, slower one.
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  async function handleSearch(event: FormEvent) {
    event.preventDefault();
    if (query.trim().length < 2) {
      setStatus("error");
      setError("Type at least 2 letters.");
      return;
    }
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setResults([]);
    setStatus("loading");
    try {
      setResults(await searchMedicines(apiBase, query.trim(), controller.signal));
      setStatus("done");
    } catch (err) {
      if (controller.signal.aborted) return; // replaced by a newer search, ignore
      setError(err instanceof Error ? err.message : "Search failed.");
      setStatus("error");
    }
  }

  return (
    <section className="border-b border-dp-line pb-5">
      <h2 className="text-sm font-semibold text-dp-ink">1. Find medicine</h2>
      <form onSubmit={handleSearch} className="mt-3 flex gap-2">
        <label htmlFor="drug-search" className="sr-only">Drug name</label>
        <input
          id="drug-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. ibuprofen, tylenol"
          className="min-w-0 flex-1 rounded-md border border-dp-line px-3 py-2 text-sm text-dp-ink outline-hidden focus:border-dp-accent"
        />
        <Button
          type="submit"
          disabled={status === "loading"}
          className="rounded-md bg-dp-accent px-4 py-2 text-sm font-medium text-dp-card hover:bg-dp-accent-dark disabled:opacity-60"
        >
          {status === "loading" ? "Searching" : "Search"}
        </Button>
      </form>

      <p className="mt-2 font-mono text-[11px] text-dp-muted">Source: OpenFDA drug label API</p>

      {status === "error" && <p role="alert" className="mt-3 text-sm text-dp-danger">{error}</p>}
      {status === "done" && results.length === 0 && (
        <p className="mt-3 text-sm text-dp-muted">No FDA label found for "{query}".</p>
      )}

      <ul className="mt-3 space-y-2">
        {results.map((medicine) => {
          const isSelected = medicine.id === selectedId;
          return (
            <li key={medicine.id}>
              <Button
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(medicine)}
                className={`w-full flex-col items-start break-words rounded-md border px-3 py-2 text-left ${
                  isSelected ? "border-dp-accent bg-dp-accent-soft" : "border-dp-line hover:border-dp-muted"
                }`}
              >
                <span className="block text-sm font-medium text-dp-ink">{medicine.brandName}</span>
                <span className="block font-mono text-xs uppercase text-dp-muted">{medicine.genericName}</span>
                <span className="block text-xs text-dp-muted">{medicine.manufacturer}</span>
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
