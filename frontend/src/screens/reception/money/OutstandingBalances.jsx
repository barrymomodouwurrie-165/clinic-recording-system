import { Link } from "react-router-dom";
import Card from "../../../components/Card";
import { formatDalasi } from "../../../utils/money";

export default function OutstandingBalances({ patients }) {
  const total = patients.reduce((sum, p) => sum + p.balance, 0);

  return (
    <Card title="Money still owed">
      {patients.length === 0 && <div className="text-base text-muted">Nobody owes money.</div>}
      <ul className="m-0 flex list-none flex-col p-0">
        {patients.map((p) => (
          <li
            key={p.id}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft py-3 last:border-b-0"
          >
            <Link to={`/patients/${p.id}`} className="text-[17px] font-semibold text-ink">
              {p.name}
            </Link>
            <div className="flex items-center gap-3">
              <strong className="text-[17px] text-owed">{formatDalasi(p.balance)}</strong>
              <Link
                to={`/payment/${p.id}`}
                className="flex min-h-11 items-center rounded-xl bg-teal px-4 text-[15px] font-bold text-white no-underline hover:bg-teal-dark"
              >
                Take payment
              </Link>
            </div>
          </li>
        ))}
      </ul>
      {patients.length > 0 && (
        <div className="flex justify-between rounded-xl bg-[#fdecea] px-4 py-3 text-[17px] font-bold text-owed">
          <span>Total owed</span>
          <span>{formatDalasi(total)}</span>
        </div>
      )}
    </Card>
  );
}
