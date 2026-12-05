import Button from "./Button";
import type { DuplicateWarning } from "../types";

interface DuplicateAlertProps {
  warning: DuplicateWarning;
  onCancel: () => void;
}

// Keep the simulation conservative: do not insert the repeated generic.
export default function DuplicateAlert({ warning, onCancel }: DuplicateAlertProps) {
  const { assignment, existing } = warning;
  return (
    <div role="alertdialog" aria-label="Duplicate salt warning" className="rounded-md border border-dp-warn bg-dp-warn-soft p-4">
      <p className="text-sm font-semibold text-dp-warn">Duplicate salt check</p>
      <p className="mt-1 text-sm text-dp-ink">
        {assignment.patientName} already has <span className="font-mono uppercase">{existing.genericName}</span> in the{" "}
        {existing.slot} pouch ({existing.brandName}, <span className="font-mono">{existing.batchId}</span>). Adding{" "}
        {assignment.medicine.brandName} was not added. Check the existing assignment; this is a name comparison, not a clinical interaction check.
      </p>
      <div className="mt-3 flex gap-2">
        <Button type="button" onClick={onCancel} className="rounded-md bg-dp-ink px-3 py-1.5 text-sm text-dp-card">
          Cancel
        </Button>

      </div>
    </div>
  );
}
