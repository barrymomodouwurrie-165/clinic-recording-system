import { formatDalasi } from "../../../utils/money";

export default function SummaryTiles({ totals, label }) {
  const parts = [
    ["Money collected", formatDalasi(totals.collected), ""],
    ["− Doctor's fees", formatDalasi(totals.doctorFees), "Consultation fees the doctor takes home"],
    ["= Clinic income", formatDalasi(totals.income), ""],
    [
      "− Expenses",
      formatDalasi(totals.expenses),
      `Cash ${formatDalasi(totals.expensesCash)} · Wave ${formatDalasi(totals.expensesWave)} · Bank ${formatDalasi(totals.expensesBank)}`,
    ],
  ];
  const negative = totals.leftOver < 0;

  return (
    <section aria-label={`Summary for ${label}`} className="flex flex-wrap items-stretch gap-4 rounded-2xl border border-line-soft bg-white p-5">
      <div className="flex min-w-60 flex-[1_1_240px] flex-col justify-center gap-1 rounded-xl bg-role-admin px-5 py-4 text-white">
        <span className="text-base text-[#e4dcf2]">Left over in {label}</span>
        <strong className="text-[48px] leading-none">{negative ? `− ${formatDalasi(-totals.leftOver)}` : formatDalasi(totals.leftOver)}</strong>
        <span className="text-sm text-[#e4dcf2]">Clinic income minus expenses</span>
      </div>
      <dl className="m-0 grid flex-[2_1_420px] grid-cols-2 gap-3">
        {parts.map(([name, value, hint]) => (
          <div key={name} className="flex flex-col gap-0.5 rounded-xl bg-grey-soft px-4 py-3">
            <dt className="text-[15px] font-semibold text-muted">{name}</dt>
            <dd className="m-0 text-[24px] font-bold">{value}</dd>
            {hint && <span className="text-sm text-muted">{hint}</span>}
          </div>
        ))}
      </dl>
    </section>
  );
}
