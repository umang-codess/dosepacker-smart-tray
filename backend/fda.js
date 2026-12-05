// FDA arrays become predictable strings; missing fields are not silently invented.
const first = (value, fallback) => Array.isArray(value) && typeof value[0] === "string" ? value[0] : fallback;
export function toMedicine(label) {
  const fda = label.openfda || {};
  return {
    id: label.id,
    brandName: first(fda.brand_name, "Unknown brand"),
    genericName: first(fda.generic_name, "Unknown generic"),
    manufacturer: first(fda.manufacturer_name, "Unknown manufacturer"),
    dosageWarning: first(label.boxed_warning, first(label.warnings, "No warning listed on label.")),
  };
}
export async function lookupMedicine(name, key = "") {
  const params = new URLSearchParams({ search: `openfda.brand_name:"${name}" openfda.generic_name:"${name}"`, limit: "4" });
  if (key) params.set("api_key", key);
  const response = await fetch(`https://api.fda.gov/drug/label.json?${params}`, { signal: AbortSignal.timeout(15000) });
  if (response.status === 404) return [];
  if (!response.ok) throw new Error("OpenFDA unavailable. Please try again.");
  const data = await response.json();
  return (data.results || []).filter((label) => typeof label.id === "string").map(toMedicine);
}
