import { formatDalasi } from "../../../utils/money";

const signed = (amount) => (amount < 0 ? `− ${formatDalasi(-amount)}` : formatDalasi(amount));

export default function SummaryRow({ totals }) {
  const tiles = [
    { label: "Money collected", value: formatDalasi(totals.collected), style: "bg-white border border-line-soft text-ink" },
    { label: "Doctor's fees", value: `− ${formatDalasi(totals.doctorFees)}`, style: "bg-doctor-soft text-doctor-dark" },
    { label: "Clinic income", value: formatDalasi(totals.income), style: "bg-white border border-line-soft text-ink" },
    { label: "Expenses", value: `− ${formatDalasi(totals.expenses)}`, style: "bg-amber-soft text-amber-dark" },
    { label: "Left over", value: signed(totals.leftOver), style: "bg-teal text-white" },
  ];

  return (
    <section aria-label="Week totals" className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
      {tiles.map((t) => (
        <div key={t.label} className={`flex flex-col gap-1 rounded-2xl px-5 py-4 ${t.style}`}>
          <span className="text-[15px] font-semibold opacity-90">{t.label}</span>
          <span className="text-[26px] font-bold">{t.value}</span>
        </div>
      ))}
    </section>
  );
}
