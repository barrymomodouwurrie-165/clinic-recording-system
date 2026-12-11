import Card from "../../../components/Card";
import { formatDalasi } from "../../../utils/money";

export default function TotalsCard({ title, rows }) {
  return (
    <Card title={title}>
      <ul className="m-0 flex list-none flex-col p-0">
        {rows.map(([label, amount]) => (
          <li
            key={label}
            className="flex items-center justify-between gap-3 border-b border-line-soft py-2.5 text-[17px] last:border-b-0"
          >
            <span>{label}</span>
            <strong>{formatDalasi(amount)}</strong>
          </li>
        ))}
      </ul>
    </Card>
  );
}
