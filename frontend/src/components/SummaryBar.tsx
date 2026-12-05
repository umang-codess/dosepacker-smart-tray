interface SummaryBarProps {
  total: number;
  pending: number;
  dispensed: number;
  patients: number;
}

export default function SummaryBar({ total, pending, dispensed, patients }: SummaryBarProps) {
  const stats = [
    { label: "Total pouches", value: total },
    { label: "Pending", value: pending },
    { label: "Dispensed", value: dispensed },
    { label: "Patients", value: patients },
  ];

  return (
    <dl className="grid grid-cols-2 border-b border-dp-line bg-dp-card sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="border-r border-dp-line px-5 py-3 last:border-r-0">
          <dt className="text-xs text-dp-muted">{stat.label}</dt>
          <dd className="font-mono text-2xl text-dp-ink" data-testid={`stat-${stat.label}`}>
            {String(stat.value).padStart(2, "0")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
