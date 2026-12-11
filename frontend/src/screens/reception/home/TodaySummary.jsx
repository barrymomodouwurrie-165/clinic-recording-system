import { Link } from "react-router-dom";

const boxClass =
  "flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-line-soft bg-white px-[22px] py-[18px] text-ink no-underline";

export default function TodaySummary({ paidPatients, collected, linked = true }) {
  const content = (
    <>
      <span className="text-[17px]">
        <strong>{paidPatients} {paidPatients === 1 ? "patient" : "patients"}</strong> finished and paid today
      </span>
      <span className="text-[17px]">
        Money collected: <strong className="text-[22px] text-teal-dark">{collected}</strong>
        {linked && <span className="ml-2 font-semibold text-teal">See details</span>}
      </span>
    </>
  );

  if (!linked) return <div className={boxClass}>{content}</div>;

  return (
    <Link to="/money-today" className={`${boxClass} hover:border-teal`}>
      {content}
    </Link>
  );
}
