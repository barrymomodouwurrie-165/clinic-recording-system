import { Link } from "react-router-dom";
import Card from "../../../components/Card";

export default function SeenToday({ patients }) {
  return (
    <Card title={`Seen today (${patients.length})`}>
      {patients.length === 0 && <div className="text-base text-muted">No patients seen yet today.</div>}
      <ul className="m-0 flex list-none flex-col p-0">
        {patients.map((p) => (
          <li
            key={p.id}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft py-3 last:border-b-0"
          >
            <span className="flex flex-col">
              <strong className="text-[17px]">{p.name}</strong>
              <span className="text-[15px] text-muted">{p.exam}</span>
            </span>
            {p.reportDone ? (
              <span className="rounded-xl bg-teal-soft px-4 py-2 text-[15px] font-bold text-teal-dark">Report done</span>
            ) : (
              <Link
                to={`/patients/${p.id}/report`}
                className="flex min-h-11 items-center rounded-xl bg-doctor px-4 text-[15px] font-bold text-white no-underline hover:bg-doctor-dark"
              >
                Finish report
              </Link>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
