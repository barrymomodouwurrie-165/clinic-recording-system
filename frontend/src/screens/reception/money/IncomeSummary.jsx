import { formatDalasi } from "../../../utils/money";

export default function IncomeSummary({ collected, consultationFees }) {
  const tiles = [
    { label: "Total collected", value: formatDalasi(collected), style: "bg-white border border-line-soft text-ink" },
    {
      label: "Consultation fees (for the doctor)",
      value: `− ${formatDalasi(consultationFees)}`,
      style: "bg-doctor-soft text-doctor-dark",
    },
    { label: "Clinic income today", value: formatDalasi(collected - consultationFees), style: "bg-teal text-white" },
  ];

  return (
    <section aria-label="Today's income" className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
      {tiles.map((t) => (
        <div key={t.label} className={`flex flex-col gap-1 rounded-2xl px-5 py-4 ${t.style}`}>
          <span className="text-[15px] font-semibold opacity-90">{t.label}</span>
          <span className="text-[30px] font-bold">{t.value}</span>
        </div>
      ))}
    </section>
  );
}
