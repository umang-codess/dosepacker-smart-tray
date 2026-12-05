import type { Medicine, MedicineResponse } from "./types";

// Calls our own backend, never OpenFDA directly, so the API key stays on the server.
export async function searchMedicines(apiBase: string, name: string, signal: AbortSignal): Promise<Medicine[]> {
  const response = await fetch(`${apiBase}/api/medicine?name=${encodeURIComponent(name)}`, { signal });
  const data: MedicineResponse = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Search failed.");
  return data.results ?? [];
}
