import { formatDalasi } from "../../../utils/money";

const signed = (amount) => (amount < 0 ? `− ${formatDalasi(-amount)}` : formatDalasi(amount));

export default function MoneyTable({ columns, rows, total }) {
  const cell = (c, value) => (c.money ? signed(value) : value);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-140 border-collapse text-left text-base">
        <thead>
          <tr className="border-b-2 border-line-soft text-[15px] text-muted">
            {columns.map((c, i) => (
              <th key={c.key} className={`py-2.5 pr-3 font-semibold ${i > 0 ? "text-right" : ""}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[columns[0].key]} className="border-b border-line-soft">
              {columns.map((c, i) => (
                <td key={c.key} className={`py-3 pr-3 tabular-nums ${i > 0 ? "text-right" : "font-semibold"}`}>
                  {cell(c, r[c.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {total && (
          <tfoot>
            <tr className="bg-grey-soft font-bold">
              {columns.map((c, i) => (
                <td key={c.key} className={`py-3 pr-3 tabular-nums ${i > 0 ? "text-right" : "pl-3"}`}>
                  {cell(c, total[c.key])}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
