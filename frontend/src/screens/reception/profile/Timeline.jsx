import { useState } from "react";
import Card from "../../../components/Card";

const RECENT_COUNT = 5;

const types = {
  visit: { label: "Visit", dot: "bg-teal", chip: "bg-teal-soft text-teal-dark" },
  report: { label: "Report", dot: "bg-doctor", chip: "bg-doctor-soft text-doctor-dark" },
  payment: { label: "Payment", dot: "bg-amber", chip: "bg-amber-soft text-amber-dark" },
};

export default function Timeline({ items, title = "Visits, reports and payments" }) {
  const [showAll, setShowAll] = useState(false);
  const hasMore = items.length > RECENT_COUNT;
  const shown = showAll ? items : items.slice(0, RECENT_COUNT);

  const toggle = hasMore && (
    <button
      type="button"
      onClick={() => setShowAll(!showAll)}
      className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-base font-semibold text-teal hover:border-teal"
    >
      {showAll ? "Show recent" : `See all (${items.length})`}
    </button>
  );

  return (
    <Card title={title} action={toggle}>
      {items.length === 0 && <div className="text-base text-muted">Nothing yet.</div>}
      <ol className="m-0 flex list-none flex-col p-0">
        {shown.map((item, i) => {
          const t = types[item.type];
          const isLast = i === shown.length - 1;
          return (
            <li key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className={`mt-1.5 size-3.5 shrink-0 rounded-full ${t.dot}`} />
                {!isLast && <span className="w-0.5 flex-1 bg-line-soft" />}
              </div>
              <div className={`flex flex-1 flex-col gap-1 ${isLast ? "" : "pb-5"}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[15px] font-semibold text-muted">{item.date}</span>
                  <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${t.chip}`}>{t.label}</span>
                </div>
                <div className="text-[17px] font-bold">{item.title}</div>
                {item.detail && <div className="text-[15px] text-muted">{item.detail}</div>}
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
