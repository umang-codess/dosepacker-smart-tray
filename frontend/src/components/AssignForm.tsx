import Button from "./Button";
import { useState, type FormEvent } from "react";
import { SLOTS } from "../constants";
import type { DoseSlot, Medicine } from "../types";

interface AssignFormProps {
  medicine: Medicine | null;
  onAssign: (patientName: string, slot: DoseSlot) => void;
}

export default function AssignForm({ medicine, onAssign }: AssignFormProps) {
  const [patientName, setPatientName] = useState("");
  const [slot, setSlot] = useState<DoseSlot>("Morning");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!patientName.trim()) {
      setError("Patient name is required.");
      return;
    }
    setError("");
    // Patient name stays filled: a pharmacist usually adds several medicines for one patient.
    onAssign(patientName.trim(), slot);
  }

  return (
    <section className="pb-4">
      <h2 className="text-sm font-semibold text-dp-ink">2. Assign to pouch</h2>
      <p className="mt-2 text-sm text-dp-muted">
        Selected: <span className="font-medium text-dp-ink">{medicine ? medicine.brandName : "none"}</span>
      </p>

      <form onSubmit={handleSubmit} className="mt-3 space-y-3">
        <div>
          <label htmlFor="patient" className="text-xs text-dp-muted">Patient name</label>
          <input
            id="patient"
            maxLength={80}
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="mt-1 w-full rounded-md border border-dp-line px-3 py-2 text-sm text-dp-ink outline-hidden focus:border-dp-accent"
          />
        </div>

        <fieldset>
          <legend className="text-xs text-dp-muted">Dose slot</legend>
          <div className="mt-1 grid grid-cols-3 gap-1">
            {SLOTS.map((info) => (
              <label
                key={info.slot}
                className={`cursor-pointer rounded-md border px-2 py-2 text-center text-xs ${
                  slot === info.slot ? "border-dp-accent bg-dp-accent-soft text-dp-ink" : "border-dp-line text-dp-muted"
                }`}
              >
                <input
                  type="radio"
                  name="slot"
                  value={info.slot}
                  checked={slot === info.slot}
                  onChange={() => setSlot(info.slot)}
                  className="sr-only peer"
                />
                {info.slot}
                <span className="block font-mono peer-focus-visible:outline-2 peer-focus-visible:outline-dp-accent">{info.time}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {error && <p role="alert" className="text-sm text-dp-danger">{error}</p>}

        <Button
          type="submit"
          disabled={!medicine}
          className="w-full rounded-md bg-dp-ink px-4 py-2 text-sm font-medium text-dp-card disabled:opacity-40"
        >
          Add to tray
        </Button>
      </form>
    </section>
  );
}
