import { Link } from "react-router-dom";

export default function TodaySummary({ paidPatients, collected }) {
  return (
    <Link
      to="/money-today"
      className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-line-soft bg-white px-[22px] py-[18px] text-ink no-underline hover:border-teal"
    >
      <span className="text-[17px]">
        <strong>{paidPatients} {paidPatients === 1 ? "patient" : "patients"}</strong> finished and paid today
      </span>
      <span className="text-[17px]">
        Money collected: <strong className="text-[22px] text-teal-dark">{collected}</strong>
        <span className="ml-2 font-semibold text-teal">See details</span>
      </span>
    </Link>
  );
}
